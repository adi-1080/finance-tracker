# Finance Tracker

A modern web application for tracking income and expenses with OTP-based authentication and detailed analytics.

## Features

- 1.User Authentication with OTP verification
- 2.Track Income and Expense transactions
- 3.Categorize transactions
- 4.View transaction history with filtering and sorting
- 5.Pagination support for large datasets
- 6.User profile management
- 7.Secure password hashing with bcryptjs
- 8.JWT token-based authentication
- 9.Responsive UI with Tailwind CSS

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- Tailwind CSS for styling
- Vite for bundling

### Backend
- Node.js with Express 5
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Dotenv for environment variables

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** - [Install MongoDB Community Edition](https://docs.mongodb.com/manual/installation/) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Cloud)
- **Git** - [Download](https://git-scm.com/)

## Project Structure

```
finance-tracker/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   └── transactionController.js
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   ├── errorHandler.js
│   │   └── validate.js
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Transaction.js     # Transaction schema
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   └── transactions.js    # Transaction routes
│   ├── utils/
│   │   ├── email.js           # Email sending
│   │   └── otp.js             # OTP generation
│   ├── .env                   # Environment variables
│   ├── index.js               # Server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── TransactionForm.jsx
│   │   │   ├── TransactionList.jsx
│   │   │   ├── FilterSort.jsx
│   │   │   └── Pagination.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Signin.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Profile.jsx
│   │   ├── utils/
│   │   │   └── api.js         # Axios instance
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── README.md
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/finance-tracker.git
cd finance-tracker
```

### 2. Backend Setup

#### 2.1 Navigate to Backend Directory

```bash
cd backend
```

#### 2.2 Install Dependencies

```bash
npm install
```

#### 2.3 Create Environment Variables

Create a `.env` file in the `backend` directory:

```bash
touch .env
```

Add the following environment variables to `.env`:

```env
# MongoDB Connection (Use MongoDB Atlas for cloud or local MongoDB)
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?appName=Cluster0

# JWT Configuration
JWT_SECRET=your_super_secret_key_here_change_in_production
JWT_EXPIRE=7d

# Server Port
PORT=5000

# Email Configuration (Optional - currently logs to console)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

**Note:** Replace the MongoDB URI with your own connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

#### 2.4 Verify Database Connection

Ensure MongoDB is running:
- **Local MongoDB**: `mongod` command
- **MongoDB Atlas**: No action needed, just ensure internet connection

#### 2.5 Start Backend Server

```bash
# Development mode with hot reload
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

#### 3.1 Open New Terminal and Navigate to Frontend

```bash
cd frontend
```

#### 3.2 Install Dependencies

```bash
npm install
```

#### 3.3 Start Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Running the Application

### Quick Start (Both Frontend & Backend)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open your browser and navigate to:
```
http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/verify-signup` - Verify signup OTP
- `POST /api/auth/signin` - Login user
- `POST /api/auth/verify-signin` - Verify signin OTP

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create new transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

## Usage

### 1. Landing Page
- Visit the landing page to learn about the app
- Click "Create Account" to sign up or "Already have an account?" to sign in

### 2. Sign Up
- Enter username, email, and password
- Receive OTP via email (currently logged to console)
- Enter OTP to verify and create account

### 3. Sign In
- Enter email and password
- Receive OTP for verification
- Enter OTP to log in

### 4. Dashboard
- View all transactions
- Add new income or expense transactions
- Filter and sort transactions
- Pagination support

### 5. Profile
- View and manage user information

## Environment Variables Explained

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.xxx` |
| `JWT_SECRET` | Secret key for JWT signing | `your_secret_key` |
| `JWT_EXPIRE` | JWT expiration time | `7d` |
| `PORT` | Backend server port | `5000` |

## Troubleshooting

### Issue: "Cannot find module" errors
**Solution:** Ensure all dependencies are installed
```bash
npm install
```

### Issue: MongoDB connection error
**Solution:** 
- Verify MongoDB URI in `.env`
- Ensure MongoDB server is running
- Check network connectivity for MongoDB Atlas

### Issue: Port already in use
**Solution:**
```bash
# Find and kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Find and kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

### Issue: CORS errors
**Solution:** Ensure backend is running on `http://localhost:5000` and frontend on `http://localhost:5173`

### Issue: OTP not received
**Solution:** Currently, OTP is logged to the backend console. Check terminal where backend is running.

## Building for Production

### Frontend Build
```bash
cd frontend
npm run build
```

This creates an optimized production build in the `dist` folder.

### Backend Deployment
```bash
cd backend
npm start
```

## Security Considerations

- Change `JWT_SECRET` to a strong, random string in production
- Keep `.env` files out of version control (use `.gitignore`)
- Use HTTPS in production
- Implement proper email service for OTP delivery
- Add rate limiting for API endpoints
- Validate and sanitize all user inputs

## Future Enhancements

- [ ] Real email service integration
- [ ] Budget categories and limits
- [ ] Transaction export (CSV/PDF)
- [ ] Dark mode support
- [ ] Multi-currency support
- [ ] Recurring transactions
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and charts

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email adityagupta5277@gmail.com or open an issue on GitHub.

## Authors

- **Aditya Gupta** - Initial work

## Acknowledgments

- React documentation
- Express.js documentation
- MongoDB documentation
- Tailwind CSS
