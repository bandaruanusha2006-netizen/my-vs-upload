const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Middleware to verify JWT token and admin role
const authenticateAdmin = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Access denied' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    if (verified.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid token' });
  }
};

// Get platform analytics
router.get('/analytics', authenticateAdmin, (req, res) => {
  const analytics = {
    totalUsers: 1250,
    totalEvents: 340,
    totalRevenue: 2500000,
    monthlyGrowth: {
      users: 15,
      events: 22,
      revenue: 18
    },
    popularVenues: [
      { name: 'Grand Hall', bookings: 45 },
      { name: 'Royal Palace', bookings: 38 },
      { name: 'Garden Resort', bookings: 29 }
    ],
    revenueByCategory: {
      venue: 40,
      food: 30,
      decorations: 15,
      entertainment: 10,
      other: 5
    }
  };

  res.json(analytics);
});

// Get all users (admin only)
router.get('/users', authenticateAdmin, (req, res) => {
  const mockUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', eventsCount: 3 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', eventsCount: 2 },
    { id: 3, name: 'Admin User', email: 'admin@eventaura.com', role: 'admin', eventsCount: 0 }
  ];

  res.json(mockUsers);
});

// Get all events (admin only)
router.get('/events', authenticateAdmin, (req, res) => {
  const mockEvents = [
    { id: 1, title: 'Birthday Party', user: 'John Doe', date: '2024-06-15', status: 'completed', budget: 50000 },
    { id: 2, title: 'Wedding Ceremony', user: 'Jane Smith', date: '2024-07-20', status: 'planning', budget: 200000 },
    { id: 3, title: 'Corporate Event', user: 'John Doe', date: '2024-08-10', status: 'confirmed', budget: 150000 }
  ];

  res.json(mockEvents);
});

// Get all venues (admin only)
router.get('/venues', authenticateAdmin, (req, res) => {
  const mockVenues = [
    { id: 1, name: 'Grand Hall', location: 'Mumbai', capacity: 200, price: 25000, status: 'active' },
    { id: 2, name: 'Royal Palace', location: 'Delhi', capacity: 150, price: 35000, status: 'active' }
  ];

  res.json(mockVenues);
});

// Get all vendors (admin only)
router.get('/vendors', authenticateAdmin, (req, res) => {
  const mockVendors = [
    { id: 1, name: 'Premium Catering', type: 'Food', rating: 4.5, status: 'active' },
    { id: 2, name: 'Elegant Decor', type: 'Decorations', rating: 4.8, status: 'active' },
    { id: 3, name: 'Sound Masters', type: 'Entertainment', rating: 4.2, status: 'inactive' }
  ];

  res.json(mockVendors);
});

module.exports = router;