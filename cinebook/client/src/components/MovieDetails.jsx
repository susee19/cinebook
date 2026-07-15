

import React from 'react'
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
const TRAILERS = {
  "Inception": "https://www.youtube.com/watch?v=YoHD9XEInc0",
  "KGF Chapter 2": "https://www.youtube.com/watch?v=JKa05nyUmuQ",
  "RRR": "https://www.youtube.com/watch?v=NgBoMJy386M",
  "The Dark Knight": "https://www.youtube.com/watch?v=EXeTwQWrcwY",
  "Interstellar": "https://www.youtube.com/watch?v=zSWdZVtXT7E",
  "Pushpa": "https://www.youtube.com/watch?v=Q1NKMPhP8PY",
  "Avatar": "https://www.youtube.com/watch?v=5PSNL1qE6VY",
  "Baahubali 2": "https://www.youtube.com/watch?v=G62HrubdD6o"
};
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
export default function MovieDetails() {
  const [selectedTime, setSelectedTime] = useState(null)
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
  fetch(`http://localhost:5001/api/movies/${id}`)
    .then((res) => res.json())
    .then((data) => setMovie(data));
}, [id]);
   if (!movie) {
  return <h2>Loading...</h2>;
  }
  return (
    // INCONSISTENT STYLING:  completely different from MovieList correct it!
    <div style={{ background: '#141414', minHeight: '100vh', fontFamily: 'Inter, Arial, sans-serif', color: '#FFF' }}>

      <div style={{ background: '#141414', padding: '12px 30px', display: 'flex', alignItems: 'center', gap: '20px' }}>
       <button
          onClick={()=>navigate(-1)}
          style={{ background: '#2563EB',color: '#FFF',border: 'none', padding: '6px 14px', cursor: 'pointer', borderRadius: '3px' }}
        >
          ← Back
        </button>
        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>Movie Details</span>
      </div>

      <div style={{ display: 'flex', gap: '40px', padding: '40px', flexWrap: 'wrap' }}>
        <img
          src={POSTERS[movie.title]}
          alt="poster"
          style={{ width: '280px', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
        />

        <div style={{ flex: 1, minWidth: '260px' }}>
          <h1 style={{ fontSize: '36px', margin: '0 0 10px', fontFamily: 'Inter, Arial, sans-serif' }}>
            {movie.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ color: '#f5c518', fontSize: '20px' }}>
              {'★'.repeat(Math.round(movie.rating / 2))}
              {'☆'.repeat(5 - Math.round(movie.rating / 2))}
            </span>
            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{movie.rating}/10</span>
          </div>

          {/* BUG #16: Renders raw array — "en,fr" with no formatting */}
          <p style={{ color: '#FFF', marginBottom: '8px' }}>
            <strong>Language:</strong> {movie.language.join(", ")}
          </p>

          <p style={{ color: '#FFF', marginBottom: '8px' }}>
            <strong>Director:</strong> {movie.director}
          </p>
           {/* 
          <p style={{ color: '#FFF', marginBottom: '16px' }}>
           <strong>Cast:</strong> {movie.cast.join(', ')}
          </p>
           *\}
          {/* BUG :  something you usually see in cards but missing here */}
          <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '20px', fontSize: '14px' }}>
            {movie.description}
          </p>

          <button
            onClick={() => window.open(TRAILERS[movie.title], "_blank")}
            style={{
              background: '#2563EB', color: 'white', border: 'none',
              padding: '10px 24px', borderRadius: '4px', cursor: 'pointer',
              fontSize: '14px', marginBottom: '24px', marginRight: '12px'
            }}
          >
            ▶ Play Trailer
          </button>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '12px', fontSize: '16px' }}>Select Showtime</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {movie.showtimes.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  style={{
                    padding: '8px 18px',
                    background: selectedTime === time ? '#2563EB' : '#555',
                    color: selectedTime === time ? 'white' : '#FFF',
                    border: '1px solid #555', borderRadius: '4px',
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
            onClick={() => navigate("/seats", {
                                  state: {
                                    movie,
                                    showtime: selectedTime,
                                  },
                                })}
            style={{
              background: '#2563EB', color: 'white', border: 'none',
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
