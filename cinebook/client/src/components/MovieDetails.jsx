

import React, { useState } from 'react'


const HARDCODED_MOVIE = {
  title:       'Inception',
  rating:      9.2,
  stars:       2,             
  synopsis:    'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O. but the real question is whether any of this is real or whether the entire premise of the film is itself a construct of a deeper dream layer that the protagonist cannot escap',
  language:    ['en', 'fr'],  // BUG :array never formatted
  directer:    'Christopher Nolan',  // BUG : Director field silently renders blank whyy
  cast:        ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
  showtimes:   ['10:00', '13:30', '17:00', '21:15'],
  poster:      'https://picsum.photos/seed/inception/400/600',
}

export default function MovieDetails() {
  const [selectedTime, setSelectedTime] = useState(null)

  return (
    // INCONSISTENT STYLING:  completely different from MovieList correct it!
    <div style={{ background: '#ffffff', minHeight: '100vh', fontFamily: 'Courier New, monospace', color: '#111' }}>

      <div style={{ background: '#E50914', padding: '12px 30px', display: 'flex', alignItems: 'center', gap: '20px' }}>
=        <button
          onClick={() => alert('Going back...')}
          style={{ background: 'white', border: 'none', padding: '6px 14px', cursor: 'pointer', borderRadius: '3px' }}
        >
          ← Back
        </button>
        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>Movie Details</span>
      </div>

      <div style={{ display: 'flex', gap: '40px', padding: '40px', flexWrap: 'wrap' }}>
        <img
          src={HARDCODED_MOVIE.poster}
          alt="poster"
          style={{ width: '280px', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
        />

        <div style={{ flex: 1, minWidth: '260px' }}>
          <h1 style={{ fontSize: '36px', margin: '0 0 10px', fontFamily: 'Arial Black, sans-serif' }}>
            {HARDCODED_MOVIE.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ color: '#f5c518', fontSize: '20px' }}>
              {'★'.repeat(HARDCODED_MOVIE.stars)}{'☆'.repeat(5 - HARDCODED_MOVIE.stars)}
            </span>
            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{HARDCODED_MOVIE.rating}/10</span>
          </div>

          {/* BUG #16: Renders raw array — "en,fr" with no formatting */}
          <p style={{ color: '#555', marginBottom: '8px' }}>
            <strong>Language:</strong> {HARDCODED_MOVIE.language}
          </p>

          <p style={{ color: '#555', marginBottom: '8px' }}>
            <strong>Director:</strong> {HARDCODED_MOVIE.director}
          </p>

          <p style={{ color: '#555', marginBottom: '16px' }}>
            <strong>Cast:</strong> {HARDCODED_MOVIE.cast.join(', ')}
          </p>

          {/* BUG :  something you usually see in cards but missing here */}
          <p style={{ color: '#333', lineHeight: '1.6', marginBottom: '20px', fontSize: '14px' }}>
            {HARDCODED_MOVIE.synopsis}
          </p>

          <button
            onClick={() => {}}
            style={{
              background: '#111', color: 'white', border: 'none',
              padding: '10px 24px', borderRadius: '4px', cursor: 'pointer',
              fontSize: '14px', marginBottom: '24px', marginRight: '12px'
            }}
          >
            ▶ Play Trailer
          </button>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '12px', fontSize: '16px' }}>Select Showtime</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {HARDCODED_MOVIE.showtimes.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  style={{
                    padding: '8px 18px',
                    background: selectedTime === time ? '#E50914' : '#eee',
                    color: selectedTime === time ? 'white' : '#333',
                    border: '1px solid #ccc', borderRadius: '4px',
                    cursor: 'pointer', fontSize: '14px'
                  }}
                >
                  {/* BUG : ambiguous times */}
                  {time}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => alert('Proceeding to booking...')}
            style={{
              background: '#E50914', color: 'white', border: 'none',
              padding: '12px 32px', borderRadius: '4px', cursor: 'pointer',
              fontSize: '16px', fontWeight: 'bold'
            }}
          >
            Proceed to Book
          </button>
        </div>
      </div>
    </div>
  )
}
