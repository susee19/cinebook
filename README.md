Clone the repositary
git clone https://github.com/susee19/cinebook.git
cd cinebook

Install the dependencies

cd client
npm install

other terminal
cd server
npm install

Inside the server folder, create a file named .env
DB_USER=your_postgres_username
DB_HOST=localhost
DB_NAME=your_database_name
DB_PASSWORD=your_postgres_password
DB_PORT=5432

PORT=5001(add your postgres stuffs)

In PostGre
create a database cinebook and go to the query
RUN THIS

CREATE TABLE movies (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    genre TEXT[],
    language TEXT[],
    rating NUMERIC,
    release_date DATE,
    director TEXT,
    description TEXT,
    poster TEXT,
    showtimes TEXT[]
);

CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    movie_id INTEGER NOT NULL,
    showtime VARCHAR(10) NOT NULL,
    seat_number VARCHAR(5) NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_city VARCHAR(100) NOT NULL,
    booking_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id),
    CONSTRAINT unique_seat_booking
    UNIQUE(movie_id, showtime, seat_number)
);
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE movies
ADD COLUMN actors TEXT[];

cd server
node index.js or npm start

open the browser and run this only ones
http://localhost:5001/seed  (ONLY ONCE)

ANOTHER TERMINAL
cd client
npm run dev

OPEN THIS LINK : http://localhost:3000

THANK  YOU :)


