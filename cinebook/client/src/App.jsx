import { Routes, Route } from "react-router-dom";
import "./App.css";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import SeatSelection from "./components/SeatSelection";
import BookingForm from "./components/BookingForm";
import Confirmation from "./components/Confirmation";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MovieList />} />

      <Route path="/movie/:id" element={<MovieDetails />} />

      <Route path="/seats" element={<SeatSelection />} />

      <Route path="/booking" element={<BookingForm />} />

      <Route path="/confirmation" element={<Confirmation />} />
    </Routes>
  );
}

export default App;