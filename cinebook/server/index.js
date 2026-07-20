const express  = require('express')
const cors = require('cors');
const pg = require("pg");
const PDFDocument = require("pdfkit");
const bcrypt = require("bcrypt");
const app  = express();
require('dotenv').config();
const PORT = process.env.PORT || 5000
const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
});
db.connect();
const MOCK_MOVIES = [
  {
    id: 1,
    title: "Inception",
    genre: ["Sci-Fi", "Thriller"],
    language: ["English", "Hindi"],
    rating: 8.8,
    releaseDate: "2010-07-16",
    director: "Christopher Nolan",
    description: "A skilled thief enters dreams to steal secrets but is assigned the impossible task of planting an idea instead.",
    showtimes: ["10:00", "13:30", "17:00", "21:15"],
    actors: [
      "Leonardo DiCaprio",
      "Joseph Gordon-Levitt",
      "Tom Hardy",
      "Elliot Page"
    ],
    poster: "https://picsum.photos/seed/inception/300/450"
  },
  {
    id: 2,
    title: "KGF Chapter 2",
    genre: ["Action", "Drama"],
    language: ["Kannada", "Hindi", "Tamil", "Telugu"],
    rating: 8.2,
    releaseDate: "2022-04-14",
    director: "Prashanth Neel",
    description: "Rocky rises as the ruler of KGF while powerful enemies and the government close in.",
    showtimes: ["09:00", "12:30", "16:30", "20:00"],
    actors: [
      "Yash",
      "Sanjay Dutt",
      "Raveena Tandon",
      "Srinidhi Shetty"
    ],
    poster: "https://picsum.photos/seed/kgf/300/450"
  },
  {
    id: 3,
    title: "RRR",
    genre: ["Action", "Adventure"],
    language: ["Telugu", "Hindi", "Tamil"],
    rating: 7.9,
    releaseDate: "2022-03-25",
    director: "S. S. Rajamouli",
    description: "Two legendary revolutionaries unite in a fictional tale of courage and friendship.",
    showtimes: ["10:15", "14:00", "18:00", "21:30"],
    actors: [
      "N. T. Rama Rao Jr.",
      "Ram Charan",
      "Alia Bhatt",
      "Ajay Devgn"
    ],
    poster: "https://picsum.photos/seed/rrr/300/450"
  },
  {
    id: 4,
    title: "The Dark Knight",
    genre: ["Action", "Crime"],
    language: ["English"],
    rating: 9.0,
    releaseDate: "2008-07-18",
    director: "Christopher Nolan",
    description: "Batman faces the Joker, whose chaos pushes Gotham to its limits.",
    showtimes: ["11:00", "15:00", "19:00", "22:30"],
    actors: [
      "Christian Bale",
      "Heath Ledger",
      "Aaron Eckhart",
      "Michael Caine"
    ],
    poster: "https://picsum.photos/seed/darkknight/300/450"
  },
  {
    id: 5,
    title: "Interstellar",
    genre: ["Sci-Fi", "Drama"],
    language: ["English"],
    rating: 8.6,
    releaseDate: "2014-11-07",
    director: "Christopher Nolan",
    description: "A team of astronauts travel through a wormhole in search of humanity's future.",
    showtimes: ["10:30", "14:30", "18:30", "22:00"],
    actors: [
      "Matthew McConaughey",
      "Anne Hathaway",
      "Jessica Chastain",
      "Michael Caine"
    ],
    poster: "https://picsum.photos/seed/interstellar/300/450"
  },
  {
    id: 6,
    title: "Pushpa",
    genre: ["Action", "Crime"],
    language: ["Telugu", "Hindi", "Tamil"],
    rating: 7.5,
    releaseDate: "2021-12-17",
    director: "Sukumar",
    description: "A daily wage worker rises through the ranks of the red sandalwood smuggling syndicate.",
    showtimes: ["09:45", "13:15", "17:15", "20:45"],
    actors: [
      "Allu Arjun",
      "Rashmika Mandanna",
      "Fahadh Faasil",
      "Sunil"
    ],
    poster: "https://picsum.photos/seed/pushpa/300/450"
  },
  {
    id: 7,
    title: "Avatar",
    genre: ["Sci-Fi", "Adventure"],
    language: ["English"],
    rating: 7.8,
    releaseDate: "2009-12-18",
    director: "James Cameron",
    description: "A marine is sent to Pandora and finds himself caught between two worlds.",
    showtimes: ["10:00", "13:45", "17:30", "21:00"],
    actors: [
      "Sam Worthington",
      "Zoe Saldaña",
      "Sigourney Weaver",
      "Stephen Lang"
    ],
    poster: "https://picsum.photos/seed/avatar/300/450"
  },
  {
    id: 8,
    title: "Baahubali 2",
    genre: ["Action", "Drama"],
    language: ["Telugu", "Tamil", "Hindi"],
    rating: 8.1,
    releaseDate: "2017-04-28",
    director: "S. S. Rajamouli",
    description: "Shivudu discovers the truth behind Amarendra Baahubali and Mahishmati's history.",
    showtimes: ["09:30", "13:00", "17:00", "20:30"],
    actors: [
      "Prabhas",
      "Rana Daggubati",
      "Anushka Shetty",
      "Sathyaraj"
    ],
    poster: "https://picsum.photos/seed/baahubali/300/450"
  }
];
// Middleware
app.use(cors())
app.use(express.json())


// Health check
app.get('/', (req, res) => {
  res.json({ message: 'CineBook API is running' })
})
app.get("/seed", async (req, res) => {
  try {

    for (const movie of MOCK_MOVIES) {

      await db.query(
        `
        INSERT INTO movies
        (
          title,
          genre,
          language,
          rating,
          release_date,
          director,
          description,
          poster,
          showtimes,
          actors
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
        `,
        [
          movie.title,
          movie.genre,
          movie.language,
          movie.rating,
          movie.releaseDate,
          movie.director,
          movie.description,
          movie.poster,
          movie.showtimes,
          movie.actors
        ]
      );

    }
    res.send("Movies inserted successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

app.get("/api/movies", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM movies");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database Error");
  }
});
app.get("/api/movies/:id", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM movies WHERE id = $1",
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database Error" });
  }
});
app.post("/api/bookings", async (req, res) => {
  try {

    const {
  movie_id,
  movie_title,
  showtime,
  seats,
  amount,
  customer_name,
  customer_email,
  customer_phone,
  customer_city
} = req.body;
    let bookingId;
    for (const seat of seats) {

    const result=await db.query(
        `
        INSERT INTO bookings
        (
          movie_id,
          showtime,
          seat_number,
          customer_name,
          customer_email,
          customer_phone,
          customer_city
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7)
        RETURNING id
        `,
        [
          movie_id,
          showtime,
          seat,
          customer_name,
          customer_email,
          customer_phone,
          customer_city
        ]
      );
    bookingId = result.rows[0].id;
    }
     
   const doc = new PDFDocument();

res.setHeader("Content-Type", "application/pdf");

res.setHeader(
  "Content-Disposition",
  `attachment; filename=BOOK-${bookingId}.pdf`
);

doc.pipe(res);


doc.fontSize(24).text("CINEBOOK", {
  align: "center"
});
doc.moveDown();
doc.fontSize(16);
doc.text(`Booking ID : BOOK-${bookingId}`);
doc.text(`Movie : ${movie_title}`);
doc.text(`Showtime : ${showtime}`);
doc.text(`Seats : ${seats.join(", ")}`);
doc.moveDown();
doc.text(`Customer : ${customer_name}`);
doc.text(`Email : ${customer_email}`);
doc.text(`Phone : ${customer_phone}`);
doc.text(`City : ${customer_city}`);
doc.moveDown();
doc.text(`Amount Paid : ₹${amount}`);
doc.moveDown();
doc.text("Enjoy your movie!");
doc.end();
  } catch(err) {
    console.log(err);
    res.status(500).json({
      error: "Booking Failed"
    });

  }
});
app.get("/api/bookings/:movieId/:showtime", async (req, res) => {
  try {
    const result = await db.query(
      `
      SELECT seat_number
      FROM bookings
      WHERE movie_id = $1
      AND showtime = $2
      `,
      [req.params.movieId, req.params.showtime]
    );
    res.json(result.rows.map(row => row.seat_number));
  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Database Error"
    });
  }
});
app.post("/api/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password
    } = req.body;

    if (!name || !email || !password) {

      return res.status(400).json({
        error: "Please fill all fields."
      });

    }

    const existingUser = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {

      return res.status(400).json({
        error: "Email already exists."
      });

    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query(
      `
      INSERT INTO users
      (
        name,
        email,
        password
      )
      VALUES
      ($1,$2,$3)
      `,
      [
        name,
        email,
        hashedPassword
      ]
    );
    res.json({
      message: "Registered Successfully!"
    });
  }
  catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Server Error"
    });
  }
});
app.post("/api/login", async (req, res) => {
  try {
    const {
      email,
      password
    } = req.body;
    const result = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    if (result.rows.length === 0) {
      return res.status(400).json({
        error: "User not found."
      });
    }
    const user = result.rows[0];
    
    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {

      return res.status(400).json({
        error: "Incorrect password."
      });

    }
    res.json({
      message: "Login Successful!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  }
  catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Server Error"
    });
  }
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
