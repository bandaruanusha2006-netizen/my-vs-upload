const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Mock decoration data
const mockDecorations = [
  {
    id: 1,
    name: 'Floral Elegance',
    theme: 'Wedding',
    price: 15000,
    description: 'Beautiful floral arrangements with roses and lilies',
    image: '/images/decoration1.jpg'
  },
  {
    id: 2,
    name: 'Modern Glamour',
    theme: 'Birthday',
    price: 12000,
    description: 'Contemporary design with LED lights and metallic accents',
    image: '/images/decoration2.jpg'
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

// Get user decorations
router.get('/', authenticateToken, (req, res) => {
  res.json(mockDecorations);
});

// Save decoration
router.post('/', authenticateToken, (req, res) => {
  const { name, theme, price, description } = req.body;
  const newDecoration = {
    id: mockDecorations.length + 1,
    name,
    theme,
    price,
    description,
    userId: req.user.id,
    createdAt: new Date()
  };
  mockDecorations.push(newDecoration);
  res.status(201).json(newDecoration);
});

// Generate AI decorations (mock)
router.post('/generate', authenticateToken, (req, res) => {
  const { theme, budget } = req.body;

  // Mock AI-generated decoration ideas
  const aiDecorations = [
    {
      id: Date.now(),
      name: `${theme} Theme Design`,
      theme,
      price: budget,
      description: `AI-generated ${theme} decoration concept with modern elements`,
      image: '/images/ai-decoration.jpg',
      isAIGenerated: true
    }
  ];

  res.json({ decorations: aiDecorations });
});

module.exports = router;