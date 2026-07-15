

import React from 'react'
import { useNavigate, useLocation } from "react-router-dom";
export default function Confirmation() {
   const navigate = useNavigate();
   const location = useLocation();
if (!location.state) {
  navigate("/");
  return null;
}
const {
  movie,
  showtime,
  selectedSeats,
  totalPrice,
  customer,
  pdfUrl
} = location.state;
  // BUG : 
  // The button works (file downloads), but opening the "ticket" reveals nothing.
  const handleDownload = () => {

  const a = document.createElement("a");
  a.href = pdfUrl;
  a.download = "ticket.pdf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

  return (
    // the manager doesn't like STYLING
    <div style={{
      background:  '#141414',
      minHeight: '100vh', fontFamily: 'Inter, Arial, sans-serif',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
    }}>
      <div style={{
        background: 'white', borderRadius: '16px', padding: '48px 40px',
        maxWidth: '480px', width: '100%', textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
      }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎟️</div>

        <h2 style={{ fontSize: '28px', color: '#1a1a1a', marginBottom: '8px', fontFamily: 'Impact' }}>
          Booking Confirmed!
        </h2>
        <p style={{ color: '#666', marginBottom: '32px', fontSize: '14px' }}>
          Your ticket has been booked successfully.
        </p>

        <div style={{
          background: '#f9f9f9', borderRadius: '8px', padding: '20px',
          marginBottom: '28px', border: '1px dashed #ddd', textAlign: 'left'
        }}>
          {/* BUG : Booking ID has some issue */}
          <Row label="Booking ID"  value='Generated'  valueColor="#E50914" />

          <Row label="Movie"       value={movie.title} />

          <Row label="Showtime"    value={showtime} />

          <Row label="Seats"       value={selectedSeats.join(", ")} />

          <Row label="Amount Paid" value={`₹${totalPrice}`} valueColor="#2ecc71" />

          <Row label="Customer" value={customer.name} />
          
          <Row label="Email" value={customer.email} />

          <Row label="Phone" value={customer.phone} />

          <Row label="City" value={customer.city} />
        </div>

        {/* BUG : Downloads a blank PDF */}
        <button
          onClick={handleDownload}
          style={{
            background: '#E50914', color: 'white', border: 'none',
            padding: '14px 32px', borderRadius: '8px', fontSize: '15px',
            cursor: 'pointer', fontWeight: 'bold', width: '100%', marginBottom: '12px'
          }}
        >
          ⬇ Download Ticket
        </button>

        {/*alert alert !!!! */}
        <button
          onClick={() => {
  const ok = window.confirm("Are you sure you want to return to the Home page?");
  if (ok) {
    navigate("/");
  }
}}
          style={{
            background: 'transparent', color: '#E50914', border: '1px solid #E50914',
            padding: '12px 32px', borderRadius: '8px', fontSize: '14px',
            cursor: 'pointer', width: '100%'
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}

// Small helper ...........
function Row({ label, value, valueColor = '#333' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
      <span style={{ color: '#888', fontSize: '13px' }}>{label}</span>
      <span style={{ fontWeight: 'bold', color: valueColor }}>{value}</span>
    </div>
  )
}
