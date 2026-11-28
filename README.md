# 🎬 Movie Ticket Booking System

A full-stack **Movie Ticket Booking Application** that allows users to explore movies, check showtimes, select seats, and book movie tickets online. The platform provides a seamless booking experience with secure authentication, real-time seat availability, payment integration, and booking management.

The application also includes an admin dashboard to manage movies, theatres, shows, bookings, and users.

## ✨ Features

### 👤 User Features
- User registration and login.
- Secure authentication and authorization.
- Browse currently running and upcoming movies.
- Search movies by name.
- Filter movies by genre, language, and category.
- View movie details, trailers, ratings, and descriptions.
- Explore available theatres and locations.
- View showtimes and movie schedules.
- Select preferred seats through an interactive seat layout.
- Real-time seat availability.
- Book movie tickets.
- Secure online payment integration.
- Booking confirmation after successful payment.
- Download or view booking tickets.
- View booking history.
- Cancel bookings (according to cancellation policy).
- Manage user profile.

### 🎟️ Movie & Booking Features
- Dynamic movie listings.
- Multiple theatres and screens.
- Multiple shows per movie.
- Different seat categories and pricing.
- Prevention of duplicate seat bookings.
- Booking status management.
- Unique booking ID generation.
- Ticket details with movie, theatre, showtime, and seat information.

### 🔐 Authentication & Security
- Secure login and registration.
- Protected routes.
- Role-based access control.
- Input validation.
- Password encryption.
- Secure API endpoints.

### 🛠️ Admin Dashboard
- Admin login.
- Add, update, and delete movies.
- Manage movie information and posters.
- Manage theatres and screens.
- Create and manage movie shows.
- Set ticket prices.
- Manage bookings.
- View registered users.
- Monitor total bookings and revenue.
- Dashboard statistics and analytics.

## 🧑‍💻 Tech Stack

Update this section based on the technologies actually used in your project.

**Frontend**
- React.js
- JavaScript
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- Mongoose

**Authentication & Payments**
- Clerk / JWT Authentication
- Stripe / Razorpay Payment Gateway

**Other Tools**
- Git & GitHub
- Cloudinary (Image Storage)
- Vercel / Render (Deployment)

## 📁 Project Structure

```text
movie-ticket-booking/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── hooks/
│       ├── services/
│       └── App.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd movie-ticket-booking
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PAYMENT_SECRET_KEY=your_payment_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Add the frontend environment variables if required by your application.

**Important:** Never upload your `.env` file or expose secret keys on GitHub.

### 6. Run the Backend

```bash
cd server
npm run dev
```

### 7. Run the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## 🔄 Application Workflow

1. User visits the website.
2. User registers or logs in.
3. User explores available movies.
4. User selects a movie and preferred theatre.
5. User chooses a showtime.
6. User selects available seats.
7. User proceeds to payment.
8. Payment is verified by the backend.
9. Booking is confirmed.
10. User receives a booking confirmation and ticket.

## 🔮 Future Enhancements

- QR code-based ticket verification.
- Email and SMS booking notifications.
- Movie reviews and ratings.
- Wishlist and favourite movies.
- AI-powered movie recommendations.
- Multiple city and location support.
- Discount coupons and promotional offers.
- Advanced analytics for administrators.

---

**Developed with ❤️ by [Pawan kumar]**
