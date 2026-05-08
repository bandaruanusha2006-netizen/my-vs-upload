<<<<<<< HEAD
# EventAura AI

A complete production-ready AI-powered Event Planning and Budget Estimation web application.

## Features

- Plan events with AI assistance
- Estimate total event cost
- Generate AI decoration preview images
- Calculate food and venue expenses
- Manage bookings
- Download quotations
- AI recommendations for budget optimization

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Framer Motion
- React Router
- Axios
- Recharts
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- Mongoose

### AI Integrations
- OpenAI API
- Stable Diffusion API
- Gemini API

### Payments
- Razorpay
- Stripe

## Installation

1. Clone the repository
2. Install dependencies for frontend and backend
3. Set up environment variables
4. Run the application

### Frontend
```bash
cd frontend
npm install
npm start
```

### Backend
```bash
cd backend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```
MONGODB_URI=mongodb://localhost:27017/eventaura-ai
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production
OPENAI_API_KEY=your-openai-api-key
STRIPE_SECRET=your-stripe-secret-key
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
CLOUDINARY_API_KEY=your-cloudinary-api-key
PORT=5000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Forgot password

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Events
- `GET /api/events` - Get user events
- `POST /api/events` - Create new event
- `GET /api/events/:id` - Get event by ID
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Venues
- `GET /api/venues` - Get all venues
- `GET /api/venues/:id` - Get venue by ID
- `POST /api/venues` - Create venue (admin)
- `PUT /api/venues/:id` - Update venue
- `DELETE /api/venues/:id` - Delete venue

### Food
- `GET /api/food` - Get all food packages
- `POST /api/food/calculate` - Calculate food cost

### Decorations
- `GET /api/decorations` - Get user decorations
- `POST /api/decorations` - Save decoration
- `POST /api/decorations/generate` - Generate AI decorations

### Payments
- `GET /api/payments` - Get user payments
- `POST /api/payments/razorpay/order` - Create Razorpay order
- `POST /api/payments/razorpay/verify` - Verify Razorpay payment
- `POST /api/payments/stripe/create-intent` - Create Stripe payment intent
- `POST /api/payments/stripe/confirm` - Confirm Stripe payment

### AI
- `POST /api/ai/budget-recommendations` - Get budget recommendations
- `POST /api/ai/chat` - Chat with AI assistant
- `POST /api/ai/themes` - Generate event themes

### Admin
- `GET /api/admin/analytics` - Get platform analytics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/events` - Get all events
- `GET /api/admin/venues` - Get all venues
- `GET /api/admin/vendors` - Get all vendors

## Security Features

- JWT Authentication
- Password hashing with bcrypt
- Helmet security headers
- CORS protection
- Input validation
- Rate limiting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT
=======
# my-vs-upload
EventAura AI is an AI-powered full-stack event planning platform built with the MERN stack. It provides smart budget estimation, venue recommendations, AI-generated decoration previews, secure authentication, payment integration, and responsive UI/UX using React.js, Node.js, Express.js, MongoDB, OpenAI API, and Gemini API
>>>>>>> 41d08e84b26f157e1a645d37c2c91185b5da7846
