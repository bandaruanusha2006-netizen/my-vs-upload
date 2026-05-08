const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Mock food packages
const mockFoodPackages = [
  {
    id: 1,
    name: 'Basic Package',
    description: 'Essential catering for small gatherings',
    pricePerPerson: 300,
    items: ['2 Main Courses', '1 Dessert', 'Beverages'],
    minGuests: 20
  },
  {
    id: 2,
    name: 'Premium Package',
    description: 'Complete catering with appetizers and desserts',
    pricePerPerson: 600,
    items: ['Appetizers', '3 Main Courses', '2 Desserts', 'Mocktails', 'Welcome Drinks'],
    minGuests: 30
  },
  {
    id: 3,
    name: 'Luxury Package',
    description: 'Gourmet experience with live counters',
    pricePerPerson: 1000,
    items: ['Live Counters', '4 Main Courses', '3 Desserts', 'Premium Beverages', 'Chef Service'],
    minGuests: 50
  }
];

// Get all food packages
router.get('/', (req, res) => {
  res.json(mockFoodPackages);
});

// Calculate food cost
router.post('/calculate', (req, res) => {
  const { packageId, guestCount } = req.body;

  const selectedPackage = mockFoodPackages.find(p => p.id === parseInt(packageId));
  if (!selectedPackage) {
    return res.status(404).json({ message: 'Package not found' });
  }

  if (guestCount < selectedPackage.minGuests) {
    return res.status(400).json({
      message: `Minimum ${selectedPackage.minGuests} guests required for this package`
    });
  }

  const totalCost = selectedPackage.pricePerPerson * guestCount;
  const costBreakdown = {
    package: selectedPackage,
    guestCount,
    pricePerPerson: selectedPackage.pricePerPerson,
    subtotal: totalCost,
    tax: Math.round(totalCost * 0.18), // 18% GST
    total: Math.round(totalCost * 1.18)
  };

  res.json(costBreakdown);
});

module.exports = router;