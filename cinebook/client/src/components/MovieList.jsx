

import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

// Mock data simulating what the backend would return

const MOCK_MOVIES = [
  { title: 'Inception',       Genre: ['Sci-Fi','Thriller'],   rating: '8.8', language: 'English', releaseDate: '2010-07-16T00:00:00.000Z', poster: 'https://picsum.photos/seed/inception/300/450',    id: 1 },
  { title: 'KGF Chapter 2',   Genre: ['Action','Drama'],      rating: '8.2', language: 'Kannada', releaseDate: '2022-04-14T00:00:00.000Z', poster: 'https://picsum.photos/seed/kgf/300/450',         id: 2 },
  { title: 'RRR',             Genre: ['Action','Adventure'],  rating: '7.9', language: 'Telugu',  releaseDate: '2022-03-25T00:00:00.000Z', poster: 'https://picsum.photos/seed/rrr/300/450',         id: 3 },
  { title: 'The Dark Knight', Genre: ['Action','Crime'],      rating: '9.0', language: 'English', releaseDate: '2008-07-18T00:00:00.000Z', poster: 'https://picsum.photos/seed/darkknight/300/450',  id: 4 },
  { title: 'Interstellar',    Genre: ['Sci-Fi','Drama'],      rating: '8.6', language: 'English', releaseDate: '2014-11-07T00:00:00.000Z', poster: 'https://picsum.photos/seed/interstellar/300/450',id: 5 },
  { title: 'Pushpa',          Genre: ['Action','Crime'],      rating: '7.5', language: 'Telugu',  releaseDate: '2021-12-17T00:00:00.000Z', poster: 'https://picsum.photos/seed/pushpa/300/450',      id: 6 },
  { title: 'Avatar',          Genre: ['Sci-Fi','Adventure'],  rating: '7.8', language: 'English', releaseDate: '2009-12-18T00:00:00.000Z', poster: 'https://picsum.photos/seed/avatar/300/450',      id: 7 },
  { title: 'Baahubali 2',     Genre: ['Action','Drama'],      rating: '8.1', language: 'Telugu',  releaseDate: '2017-04-28T00:00:00.000Z', poster: 'https://picsum.photos/seed/baahubali/300/450',   id: 8 },
]
const POSTERS = {
  "Inception":
    "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",

  "KGF Chapter 2":
    "https://upload.wikimedia.org/wikipedia/en/d/d0/K.G.F_Chapter_2.jpg",

  "RRR":
    "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg",

  "The Dark Knight":
    "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",

  "Interstellar":
    "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",

  "Pushpa":
    "https://upload.wikimedia.org/wikipedia/en/1/11/Pushpa_2-_The_Rule.jpg",

  "Avatar":
    "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",

  "Baahubali 2":
    "https://upload.wikimedia.org/wikipedia/en/9/93/Baahubali_2_The_Conclusion_poster.jpg"
};

export default function MovieList() {
  const [movies, setMovies]   = useState(MOCK_MOVIES)
  const [search, setSearch]   = useState('')
  const [toast, setToast]     = useState(false);
  const user = JSON.parse(localStorage.getItem("cinebook_user"));
  const navigate = useNavigate();

  // BUG #3: search is completely dead.
  const handleSearch = (e) => {
    const val = e.target.value
    setSearch(val)
    const filtered = MOCK_MOVIES.filter(m =>
      m.title && m.title.toLowerCase().includes(val.toLowerCase())
    )
    setMovies(filtered)
  }

// toast is toasting your website find whyyyy!!
  const showToast = () => {
    setToast(true)
    setTimeout(() => setToast(false), 1000)
  }

  return (
    <div style={{ background: '#141414', minHeight: '100vh', fontFamily: 'Inter, Arial, sans-serif' }}>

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
      <div style={{ background: '#141414', padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ color: '#FFF', fontSize: '28px', margin: 0, fontFamily: 'Inter, Arial, sans-serif', letterSpacing: '2px' }}>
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
          {user ? (
            <button
              style={{
                background: 'transparent',
                border: '1px solid #2563EB',
                color: '#2563EB',
                padding: '8px 18px',
                borderRadius: '4px',
                fontSize: '13px',
                cursor: 'pointer'
              }}
              onClick={() => {
                if (window.confirm("Do you want to logout?")) {
                  localStorage.removeItem("cinebook_user");
                  window.location.reload();
                }
              }}
            >
              Hi, {user.name}
            </button>
          ) : (
            <button
              style={{
                background: 'transparent',
                border: '1px solid #2563EB',
                color: '#2563EB',
                padding: '8px 18px',
                borderRadius: '4px',
                fontSize: '13px',
                cursor: 'pointer'
              }}
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          )}
        </div>
      </div>

      <div style={{ padding: '30px 40px' }}>
        <h2 style={{ color: '#fff', fontFamily: 'Inter, Arial, sans-serif', fontSize: '22px', marginBottom: '20px' }}>
          🍿 Now Showing
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
        }}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => navigate(`/movie/${movie.id}`)}
              style={{
                background: '#1f1f1f', borderRadius: '6px',
                overflow: 'hidden', cursor: 'pointer', border: '1px solid #333',
              }}
            >
 
              <img src={POSTERS[movie.title]} alt="" style={{
                        width: "100%",
                        height: "540px",
                        objectFit: "cover",
                        objectPosition: "center",
                        display: "block"
                      }} />

              <div style={{ padding: '12px' }}>

                <h3 style={{ color: '#fff', margin: '0 0 6px', fontSize: '15px' }}>
                  {movie.title}
                </h3>

                <p style={{ color: '#aaa', fontSize: '12px', margin: '0 0 4px' }}>
                 Genre: {movie.Genre.join(", ")}
                </p>

                {/* BUG: Shows NaN/5 } */}
                <p style={{ color: '#f5c518', fontSize: '12px', margin: '0 0 4px' }}>
                  ⭐ {movie.rating}/10
                </p>
                {/* BUG :Datebayooo */}
                <p style={{ color: '#777', fontSize: '11px', margin: '0 0 8px' }}>
                  Release:{new Date(movie.releaseDate).toDateString()}
                </p>

                <p style={{ color: '#aaa', fontSize: '12px', margin: '0 0 10px' }}>
                  {movie.language}
                </p>

                <button
                  style={{
                    background: '#2563EB', color: 'white', border: 'none',
                    padding: '8px 16px', borderRadius: '3px', cursor: 'pointer',
                    width: '100%', fontSize: '13px'
                  }}
                  onClick={(e) => { e.stopPropagation(); navigate(`/movie/${movie.id}`) }}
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