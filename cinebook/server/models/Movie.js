const mongoose = require('mongoose')

const movieSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  genre:       { type: [String], required: true },
  language:    { type: String, required: true },
  rating:      { type: Number, required: true },
  releaseDate: { type: Date,   required: true },
  poster:      { type: String, required: true },
  showtimes:   { type: [String], required: true },
  description: { type: String },
})

module.exports = mongoose.model('Movie', movieSchema)
