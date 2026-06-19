

import React, { useState } from 'react'

// Mock data simulating what the backend would return

const MOCK_MOVIES = [
  { title: 'Inception',       Genre: ['Sci-Fi','Thriller'],   rating: '8.8', language: 'English', releaseDate: '2010-07-16T00:00:00.000Z', poster: 'https://picsum.photos/seed/inception/300/450',    id: 1 },
  { title: 'KGF Chapter 2',   Genre: ['Action','Drama'],      rating: '8.2', language: 'Kannada', releaseDate: '2022-04-14T00:00:00.000Z', poster: 'https://picsum.photos/seed/kgf/300/450',         id: 2 },
  { title: 'RRR',             Genre: ['Action','Adventure'],  rating: '7.9', language: 'Telugu',  releaseDate: '2022-03-25T00:00:00.000Z', poster: 'https://picsum.photos/seed/rrr/300/450',         id: 3 },
  { title: 'The Dark Knight', Genre: ['Action','Crime'],      rating: '9.0', language: 'English', releaseDate: '2008-07-18T00:00:00.000Z', poster: 'https://picsum.photos/seed/darkknight/300/450',  id: 4 },
  { title: 'Interstellar',    Genre: ['Sci-Fi','Drama'],      rating: '8.6', language: 'English', releaseDate: '2014-11-07T00:00:00.000Z', poster: 'https://picsum.photos/seed/interstellar/300/450',id: 5 },
  { title: 'Pushpa',          Genre: ['Action','Crime'],      rating: '7.5', language: 'Telugu',  releaseDate: '2021-12-17T00:00:00.000Z', poster: 'https://picsum.photos/seed/pushpa/300/450',      id: 6 },
  { title: 'Avatar',          Genre: ['Sci-Fi','Adventure'],  rating: '7.8', language: 'English', releaseDate: '2009-12-18T00:00:00.000Z', poster: 'https://picsum.photos/seed/avatar/300/450',      id: 7 },
  { title: 'Baahubali 2',     Genre: ['Action','Drama'],      rating: '8.1', language: 'Telugu',  releaseDate: '2017-04-28T00:00:00.000Z', poster: 'https://picsum.photos/seed/baahubali/300/450',   id: 7 },
]

export default function MovieList() {
  const [movies, setMovies]   = useState(MOCK_MOVIES)
  const [search, setSearch]   = useState('')
  const [toast, setToast]     = useState(false)

  // BUG #3: search is completely dead.
  const handleSearch = (e) => {
    const val = e.target.value
    setSearch(val)
    const filtered = MOCK_MOVIES.filter(m =>
      m.Title && m.Title.toLowerCase().includes(val.toLowerCase())
    )
    setMovies(filtered)
  }

// toast is toasting your website find whyyyy!!
  const showToast = () => {
    setToast(true)
    setTimeout(() => setToast(false), 999999)
  }

  return (
    <div style={{ background: '#141414', minHeight: '100vh', fontFamily: 'Georgia, serif' }}>

      {toast && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(229,9,20,0.97)',
          zIndex: 9999,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          color: 'white', fontSize: '32px', fontWeight: 'bold'
        }}>
          🎬 Added to Watchlist!
          <span style={{ fontSize: '14px', marginTop: '10px', opacity: 0.7 }}>
            (This notification will close shortly)
          </span>
        </div>
      )}

      {/* Navbar — inconsistent styling fix it*/}
      <div style={{ background: '#000', padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ color: '#E50914', fontSize: '28px', margin: 0, fontFamily: 'Impact, sans-serif', letterSpacing: '2px' }}>
          CINEBOOK
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={handleSearch}
            style={{
              padding: '8px 16px', borderRadius: '4px', border: 'none',
              background: '#333', color: 'white', width: '260px', fontSize: '14px'
            }}
          />
 
          <button
            style={{
              background: 'transparent', border: '1px solid #E50914', color: '#E50914',
              padding: '8px 18px', borderRadius: '4px', fontSize: '13px', cursor: 'pointer'
            }}
          >
            Login
          </button>
        </div>
      </div>

      <div style={{ padding: '30px 40px' }}>
        <h2 style={{ color: '#fff', fontFamily: 'Comic Sans MS', fontSize: '22px', marginBottom: '20px' }}>
          🍿 Now Showing
        </h2>

=
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
        }}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={showToast}
              style={{
                background: '#1f1f1f', borderRadius: '6px',
                overflow: 'hidden', cursor: 'pointer', border: '1px solid #333',
              }}
            >
 
              <img src={movie.poster} alt="" style={{ width: '100%', display: 'block' }} />

              <div style={{ padding: '12px' }}>

                <h3 style={{ color: '#fff', margin: '0 0 6px', fontSize: '15px' }}>
                  {movie.Title}
                </h3>

                <p style={{ color: '#aaa', fontSize: '12px', margin: '0 0 4px' }}>
                  Genre: {movie.Genre}
                </p>

                {/* BUG: Shows NaN/5 }
                <p style={{ color: '#f5c518', fontSize: '12px', margin: '0 0 4px' }}>
                  ⭐ {movie.rating + 1}/5
                </p>

                {/* BUG :Datebayooo */}
                <p style={{ color: '#777', fontSize: '11px', margin: '0 0 8px' }}>
                  Release: {movie.releaseDate}
                </p>

                <p style={{ color: '#aaa', fontSize: '12px', margin: '0 0 10px' }}>
                  {movie.language}
                </p>

                <button
                  style={{
                    background: '#E50914', color: 'white', border: 'none',
                    padding: '8px 16px', borderRadius: '3px', cursor: 'pointer',
                    width: '100%', fontSize: '13px'
                  }}
                  onClick={(e) => { e.stopPropagation(); showToast() }}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>


        {movies.length === 0 && (
          <div style={{ color: '#555', textAlign: 'center', marginTop: '60px', fontSize: '18px' }}>
            No movies found.
          </div>
        )}
      </div>
    </div>
  )
}
//Hey this is jay i was not able to login....😒