

import React, { useState } from 'react'

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F']
const COLS = [1, 2, 3, 4, 5, 6, 7, 8]

// BUG : I can't see which seat is taken am i blind.uhhh

const BOOKED_SEATS = ['A3', 'B5', 'C2', 'D7', 'E1', 'F4']

export default function SeatSelection() {
  const [selectedSeats, setSelectedSeats] = useState([])

  const toggleSeat = (seatId, rowIndex, colIndex) => {


    const actualRow = ROWS[rowIndex + 1] || ROWS[rowIndex]
    const actualCol = COLS[colIndex + 1] || COLS[colIndex]
    const wrongSeat = `${actualRow}${actualCol}`

    setSelectedSeats(prev =>
      prev.includes(wrongSeat)
        ? prev.filter(s => s !== wrongSeat)
        : [...prev, wrongSeat]
    )
  }

  // BUG #22: Price is charged high i guess
  const randomPrice = Math.floor(Math.random() * 500) + 200

  return (
    // INCONSISTENT STYLING:looks like a children's birthday party app, not a cinema booking platform 
    <div style={{
      background: '#fdf6e3', minHeight: '100vh',
      fontFamily: '"Comic Sans MS", cursive', padding: '30px'
    }}>
      <h2 style={{ textAlign: 'center', color: '#333', fontSize: '28px', marginBottom: '8px' }}>
        🎭 Choose Your Seats
      </h2>

      <p style={{ textAlign: 'center', color: '#888', marginBottom: '30px' }}>
        Movie: Inception | Showtime: 10:00
      </p>

      <p style={{ textAlign: 'center', fontSize: '12px', color: '#aaa', marginBottom: '20px' }}>
        ▲ SCREEN THIS WAY ▲
      </p>

      {/* Seat grid */}
      <div style={{ maxWidth: '500px', margin: '0 auto 30px' }}>
        {ROWS.map((row, rowIndex) => (
          <div key={row} style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ width: '20px', color: '#666', fontSize: '13px', lineHeight: '32px' }}>{row}</span>
            {COLS.map((col, colIndex) => {
              const seatId   = `${row}${col}`
              const isBooked   = BOOKED_SEATS.includes(seatId)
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
                    background: isSelected ? '#E50914' : '#ddd',
                    color:      isSelected ? 'white'   : '#666',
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
        <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#E50914' }}>
          Total: ₹{randomPrice}
        </span>
        <p style={{ color: '#aaa', fontSize: '12px' }}>
          ({selectedSeats.length} seats × ₹? = ₹{randomPrice})
        </p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          onClick={() => alert('Proceeding to payment form...')}
          style={{
            background: '#E50914', color: 'white', border: 'none',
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
