
import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F']
const COLS = [1, 2, 3, 4, 5, 6, 7, 8]
import { useLocation } from "react-router-dom";
// BUG : I can't see which seat is taken am i blind.uhhh


export default function SeatSelection() {
  const [selectedSeats, setSelectedSeats] = useState([])
  const location = useLocation();
  const navigate = useNavigate();
  const { movie, showtime } = location.state;
  const [bookedSeats, setBookedSeats] = useState([]);
  useEffect(() => {
  fetch(`http://localhost:5001/api/bookings/${movie.id}/${showtime}`)
    .then(res => res.json())
    .then(data => setBookedSeats(data));
}, [movie.id, showtime]);
const toggleSeat = (seatId, rowIndex, colIndex) => {

    const actualRow = ROWS[rowIndex]
    const actualCol = COLS[colIndex]
    const wrongSeat = `${actualRow}${actualCol}`

    setSelectedSeats(prev =>
      prev.includes(wrongSeat)
        ? prev.filter(s => s !== wrongSeat)
        : [...prev, wrongSeat]
    )
}
  // BUG #22: Price is charged high i guess
const totalPrice =selectedSeats.length*200;

  return (
    // INCONSISTENT STYLING:looks like a children's birthday party app, not a cinema booking platform 
    <div style={{
      background: '#141414', minHeight: '100vh',
      fontFamily: 'Inter, Arial, sans-serif', padding: '30px'
    }}>
      <h2 style={{ textAlign: 'center', color: '#2563EB', fontSize: '28px', marginBottom: '8px' }}>
        🎭 Choose Your Seats
      </h2>

      <p style={{ textAlign: 'center', color: '#2563EB', marginBottom: '30px' }}>
       Movie: {movie.title} | Showtime: {showtime}
      </p>

      <p style={{ textAlign: 'center', fontSize: '12px', color: '#2563EB', marginBottom: '20px' }}>
        ▲ SCREEN THIS WAY ▲
      </p>

      {/* Seat grid */}
      <div style={{ maxWidth: '500px', margin: '0 auto 30px' }}>
        {ROWS.map((row, rowIndex) => (
          <div key={row} style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ width: '20px', color: '#666', fontSize: '13px', lineHeight: '32px' }}>{row}</span>
            {COLS.map((col, colIndex) => {
              const seatId   = `${row}${col}`
              const isBooked   = bookedSeats.includes(seatId)
              const isSelected = selectedSeats.includes(seatId)

              return (
                <div
                  key={seatId}
                  onClick={() => !isBooked && toggleSeat(seatId, rowIndex, colIndex)}
                  style={{
                    width: '32px', height: '32px', borderRadius: '4px',
                    cursor: isBooked ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '10px',
                    // BUG #20: Booked and available both render as #ddd — identical appearance
                    background: isBooked
                                    ? '#555'
                                    : isSelected
                                      ? '#2563EB'
                                      : '#ddd',
                    color: isBooked
                                    ? '#fff'
                                    : isSelected
                                      ? '#fff'
                                      : '#666',
                    border: '1px solid #ccc',
                  }}
                >
                  {col}
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* BUG : Some came and was arguing we gave him a seat outside the cinema hall  */}
      <div style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
        <strong>Selected:</strong> {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#2563EB' }}>
          Total: ₹{totalPrice}
        </span>
        <p style={{ color: '#aaa', fontSize: '12px' }}>
          ({selectedSeats.length} seats × ₹200 = ₹{totalPrice})
        </p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          onClick={() => navigate("/booking", {
  state: {
    movie,
    showtime,
    selectedSeats,
    totalPrice
  }
})}
          style={{
            background: '#2563EB', color: 'white', border: 'none',
            padding: '12px 40px', borderRadius: '25px',
            fontSize: '16px', cursor: 'pointer', fontWeight: 'bold'
          }}
        >
          Confirm Seats →
        </button>
      </div>
    </div>
  )
}