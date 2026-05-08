const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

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

// Get budget recommendations
router.post('/budget-recommendations', authenticateToken, (req, res) => {
  const { eventType, guestCount, budget } = req.body;

  // Mock AI recommendations
  const recommendations = {
    venue: Math.round(budget * 0.4),
    food: Math.round(budget * 0.3),
    decorations: Math.round(budget * 0.15),
    entertainment: Math.round(budget * 0.1),
    miscellaneous: Math.round(budget * 0.05),
    suggestions: [
      `For a ${eventType} with ${guestCount} guests, consider a budget-friendly venue option.`,
      'Focus on local vendors to reduce transportation costs.',
      'Book decorations 2-3 months in advance for better rates.',
      'Consider seasonal food options to optimize costs.'
    ]
  };

  res.json(recommendations);
});

// Chat with AI assistant
router.post('/chat', authenticateToken, (req, res) => {
  const { message } = req.body;

  // Mock AI responses
  const responses = {
    'venue': 'I recommend checking local community halls or hotels for your venue. Consider the location, capacity, and amenities that match your event theme.',
    'food': 'For Indian weddings, traditional catering with regional specialties works well. Consider vegetarian and non-vegetarian options with around ₹500-800 per person.',
    'decorations': 'Floral arrangements, lighting, and thematic backdrops are essential. I can generate AI images of decoration ideas for your event.',
    'budget': 'A typical event budget breakdown: 40% venue, 30% food, 15% decorations, 10% entertainment, 5% miscellaneous.',
    'default': 'I can help you with event planning, budget estimation, venue selection, food arrangements, and decoration ideas. What specific aspect would you like assistance with?'
  };

  const response = Object.keys(responses).find(key =>
    message.toLowerCase().includes(key)
  ) || 'default';

  res.json({ response: responses[response] });
});

// Generate event themes
router.post('/themes', authenticateToken, (req, res) => {
  const { eventType } = req.body;

  const themes = {
    wedding: ['Royal Indian', 'Garden Romance', 'Beach Wedding', 'Modern Minimalist', 'Traditional Ceremony'],
    birthday: ['Superhero Party', 'Garden Party', 'Hollywood Glamour', 'Carnival Fun', 'Masquerade Ball'],
    corporate: ['Professional Networking', 'Team Building', 'Product Launch', 'Annual Gala', 'Awards Ceremony']
  };

  res.json({ themes: themes[eventType] || ['Classic Elegance', 'Modern Chic', 'Rustic Charm', 'Luxury Affair'] });
});

module.exports = router;