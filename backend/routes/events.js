const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Mock data for events
let mockEvents = [
  {
    id: 1,
    userId: 1,
    title: 'Birthday Party',
    date: '2024-06-15',
    guestCount: 50,
    budget: 50000,
    status: 'planning',
    venue: 'Grand Hall',
    createdAt: new Date()
  }
];

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Access denied' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid token' });
  }
};

// Get user events
router.get('/', authenticateToken, (req, res) => {
  const userEvents = mockEvents.filter(event => event.userId === req.user.id);
  res.json(userEvents);
});

// Create new event
router.post('/', authenticateToken, (req, res) => {
  const { title, date, guestCount, budget, venue } = req.body;
  const newEvent = {
    id: mockEvents.length + 1,
    userId: req.user.id,
    title,
    date,
    guestCount,
    budget,
    venue,
    status: 'planning',
    createdAt: new Date()
  };
  mockEvents.push(newEvent);
  res.status(201).json(newEvent);
});

// Get event by ID
router.get('/:id', authenticateToken, (req, res) => {
  const event = mockEvents.find(e => e.id === parseInt(req.params.id) && e.userId === req.user.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
});

// Update event
router.put('/:id', authenticateToken, (req, res) => {
  const eventIndex = mockEvents.findIndex(e => e.id === parseInt(req.params.id) && e.userId === req.user.id);
  if (eventIndex === -1) return res.status(404).json({ message: 'Event not found' });

  mockEvents[eventIndex] = { ...mockEvents[eventIndex], ...req.body };
  res.json(mockEvents[eventIndex]);
});

// Delete event
router.delete('/:id', authenticateToken, (req, res) => {
  const eventIndex = mockEvents.findIndex(e => e.id === parseInt(req.params.id) && e.userId === req.user.id);
  if (eventIndex === -1) return res.status(404).json({ message: 'Event not found' });

  mockEvents.splice(eventIndex, 1);
  res.json({ message: 'Event deleted successfully' });
});

module.exports = router;