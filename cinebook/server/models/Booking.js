const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
  bookingId:  { type: String, required: true, unique: true },
  movieId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  movieTitle: { type: String, required: true },
  seats:      { type: [String], required: true },
  showtime:   { type: String, required: true },
  name:       { type: String, required: true },
  email:      { type: String, required: true },
  phone:      { type: String, required: true },
  amount:     { type: Number, required: true },
  city:       { type: String },
  bookedAt:   { type: Date, default: Date.now },
})

module.exports = mongoose.model('Booking', bookingSchema)
