const movies = [
    {
        title: 'Avengers: Endgame',
        genre: 'Action, Adventure, Drama',
        duration: '3h 2m',
        rating: 4.5,
        image: 'https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg'
    },
    {
        title: 'Inception',
        genre: 'Sci-Fi, Thriller',
        duration: '2h 28m',
        rating: 4.8,
        image: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg'
    },
    {
        title: 'The Dark Knight',
        genre: 'Action, Crime, Drama',
        duration: '2h 32m',
        rating: 4.9,
        image: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg'
    }
];

// ---------------- MOVIE CAROUSEL ----------------
const carouselMovies = document.getElementById('carousel-movies');

movies.forEach((movie, index) => {
    carouselMovies.innerHTML += `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
            <img src="${movie.image}" class="d-block w-100 carousel-img">
            <div class="carousel-caption d-none d-md-block">
                <h5>${movie.title}</h5>
                <p>${movie.genre} · ${movie.duration}</p>
            </div>
        </div>
    `;
});

// ---------------- MOVIE LIST ----------------
const movieList = document.getElementById('movie-list');

movies.forEach(movie => {
    movieList.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="movie-card" onclick="selectMovie('${movie.title}')">
                <img src="${movie.image}" class="movie-img">
                <div class="p-3">
                    <h5>${movie.title}</h5>
                    <p>${movie.genre}</p>
                    <p>${movie.duration}</p>
                    <div>${getStars(movie.rating)}</div>
                </div>
            </div>
        </div>
    `;
});

// ---------------- STARS ----------------
function getStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<i class="fas fa-star ${i <= rating ? 'filled' : ''}"></i>`;
    }
    return stars;
}

// ---------------- SEATS ----------------
const seatContainer = document.getElementById('seat-layout');
let selectedSeats = [];
let bookedSeats = [];
let seatPrice = 10;

// create 50 seats
for (let i = 1; i <= 50; i++) {
    const seat = document.createElement('div');
    seat.classList.add('seat');
    seat.textContent = `S${i}`;
    seat.addEventListener('click', () => selectSeat(seat));
    seatContainer.appendChild(seat);
}

// ---------------- SELECT SEAT ----------------
function selectSeat(seat) {
    if (seat.classList.contains('occupied')) {
        alert("❌ This seat is already booked!");
        return;
    }

    if (seat.classList.contains('selected')) {
        seat.classList.remove('selected');
        selectedSeats = selectedSeats.filter(s => s !== seat.textContent);
    } else {
        seat.classList.add('selected');
        selectedSeats.push(seat.textContent);
    }

    updateSummary();
}

// ---------------- SELECT MOVIE ----------------
function selectMovie(title) {
    document.getElementById('selected-movie').textContent = title;
}

// ---------------- SUMMARY ----------------
function updateSummary() {
    document.getElementById('selected-seats').textContent =
        selectedSeats.length ? selectedSeats.join(', ') : 'None';

    document.getElementById('total-price').textContent =
        (selectedSeats.length * seatPrice).toFixed(2);
}

// ---------------- PAYMENT BUTTON ----------------
function processPayment() {
    if (!selectedSeats.length) {
        alert("Please select seats first!");
        return;
    }

    alert("Payment successful! 🎉");

    // mark seats as booked
    selectedSeats.forEach(id => {
        const seat = [...document.querySelectorAll('.seat')]
            .find(s => s.textContent === id);

        if (seat) {
            seat.classList.add('occupied');
            seat.classList.remove('selected');
        }

        bookedSeats.push(id);
    });

    resetBooking();
}

// ---------------- RESET ----------------
function resetBooking() {
    selectedSeats = [];

    document.getElementById('selected-seats').textContent = "None";
    document.getElementById('total-price').textContent = "0.00";
}