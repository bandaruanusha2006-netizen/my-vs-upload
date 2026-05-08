const express = require('express');

const router = express.Router();

// Mock venue data
const mockVenues = [
  {
    id: 1,
    name: 'Grand Celebration Hall',
    location: 'Mumbai, Maharashtra',
    capacity: 200,
    price: 25000,
    amenities: ['AC', 'Parking', 'Catering', 'Sound System'],
    rating: 4.5,
    image: '/images/venue1.jpg'
  },
  {
    id: 2,
    name: 'Royal Palace Banquet',
    location: 'Delhi, NCR',
    capacity: 150,
    price: 35000,
    amenities: ['AC', 'Valet Parking', 'In-house Catering', 'DJ Setup'],
    rating: 4.8,
    image: '/images/venue2.jpg'
  }
];

// Get all venues
router.get('/', (req, res) => {
  res.json(mockVenues);
});

// Get venue by ID
router.get('/:id', (req, res) => {
  const venue = mockVenues.find(v => v.id === parseInt(req.params.id));
  if (!venue) return res.status(404).json({ message: 'Venue not found' });
  res.json(venue);
});

module.exports = router;