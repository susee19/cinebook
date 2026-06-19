

import React from 'react'

export default function Confirmation() {

  // BUG : 
  // The button works (file downloads), but opening the "ticket" reveals nothing.
  const handleDownload = () => {
    const blob = new Blob([''], { type: 'application/pdf' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = 'ticket.pdf'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    // the manager doesn't like STYLING
    <div style={{
      background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
      minHeight: '100vh', fontFamily: 'Verdana, sans-serif',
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
          <Row label="Booking ID"  value="BOOK-00001"  valueColor="#E50914" />

          <Row label="Movie"       value="Inception" />

          <Row label="Showtime"    value="9:00 AM" />

          <Row label="Seats"       value="A1, A2" />


          <Row label="Amount Paid" value="₹300" valueColor="#2ecc71" />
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
          onClick={() => alert('Going home...')}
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
