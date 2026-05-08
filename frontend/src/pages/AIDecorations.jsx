import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMagic, FaPalette, FaLightbulb, FaStar, FaDownload, FaShare } from 'react-icons/fa';

const AIDecorations = () => {
  const [decorationPreferences, setDecorationPreferences] = useState({
    eventType: 'wedding',
    theme: 'romantic',
    colorScheme: 'purple-gold',
    budget: 'medium',
    guestCount: '',
    venueType: 'indoor'
  });

  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const eventTypes = [
    { value: 'wedding', label: 'Wedding' },
    { value: 'birthday', label: 'Birthday Party' },
    { value: 'corporate', label: 'Corporate Event' },
    { value: 'anniversary', label: 'Anniversary' },
    { value: 'baby-shower', label: 'Baby Shower' }
  ];

  const themes = [
    { value: 'romantic', label: 'Romantic' },
    { value: 'modern', label: 'Modern' },
    { value: 'traditional', label: 'Traditional' },
    { value: 'rustic', label: 'Rustic' },
    { value: 'vintage', label: 'Vintage' },
    { value: 'minimalist', label: 'Minimalist' }
  ];

  const colorSchemes = [
    { value: 'purple-gold', label: 'Purple & Gold' },
    { value: 'pink-gold', label: 'Pink & Gold' },
    { value: 'blue-silver', label: 'Blue & Silver' },
    { value: 'red-gold', label: 'Red & Gold' },
    { value: 'green-gold', label: 'Green & Gold' },
    { value: 'black-gold', label: 'Black & Gold' }
  ];

  const budgetRanges = [
    { value: 'budget', label: 'Budget (₹10,000-50,000)' },
    { value: 'medium', label: 'Medium (₹50,000-2,00,000)' },
    { value: 'premium', label: 'Premium (₹2,00,000+)' }
  ];

  const venueTypes = [
    { value: 'indoor', label: 'Indoor' },
    { value: 'outdoor', label: 'Outdoor' },
    { value: 'beach', label: 'Beach' },
    { value: 'garden', label: 'Garden' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDecorationPreferences(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateAISuggestions = async () => {
    setIsGenerating(true);

    // Mock AI suggestions - in real app, this would call OpenAI API
    setTimeout(() => {
      const suggestions = [
        {
          id: 1,
          title: 'Elegant Purple & Gold Wedding Setup',
          description: 'A sophisticated blend of purple orchids, gold accents, and crystal chandeliers creating a royal atmosphere.',
          estimatedCost: '₹1,50,000',
          elements: ['Purple orchid centerpieces', 'Gold-rimmed glassware', 'Crystal chandeliers', 'White table linens with gold embroidery'],
          image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop&crop=center'
        },
        {
          id: 2,
          title: 'Modern Minimalist Celebration',
          description: 'Clean lines, geometric patterns, and subtle lighting for a contemporary feel.',
          estimatedCost: '₹85,000',
          elements: ['Geometric floral arrangements', 'LED string lights', 'Minimalist table settings', 'Acrylic chairs'],
          image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=300&fit=crop&crop=center'
        },
        {
          id: 3,
          title: 'Traditional Indian Wedding Decor',
          description: 'Rich colors, intricate patterns, and traditional elements for an authentic Indian celebration.',
          estimatedCost: '₹2,25,000',
          elements: ['Marigold garlands', 'Brass lamps', 'Traditional rangoli', 'Velvet drapes with gold zari'],
          image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop&crop=center'
        },
        {
          id: 4,
          title: 'Rustic Garden Party Theme',
          description: 'Natural elements, wooden accents, and garden flowers for an outdoor celebration.',
          estimatedCost: '₹75,000',
          elements: ['Wildflower bouquets', 'Wooden crates', 'Mason jar centerpieces', 'String lights in trees'],
          image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop&crop=center'
        },
        {
          id: 5,
          title: 'Vintage Romance Setup',
          description: 'Timeless elegance with antique furniture, soft candlelight, and delicate floral arrangements.',
          estimatedCost: '₹1,25,000',
          elements: ['Antique candle holders', 'Soft pink roses', 'Crystal vases', 'Velvet table runners'],
          image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=300&fit=crop&crop=center'
        },
        {
          id: 6,
          title: 'Beach Wedding Paradise',
          description: 'Tropical paradise with seashells, palm leaves, and ocean-inspired decor.',
          estimatedCost: '₹1,75,000',
          elements: ['Palm leaf arrangements', 'Seashell centerpieces', 'Tropical flowers', 'White sand pathways'],
          image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=400&h=300&fit=crop&crop=center'
        }
      ];

      setAiSuggestions(suggestions);
      setIsGenerating(false);
    }, 2000);
  };

  const handleSuggestionSelect = (suggestion) => {
    setSelectedSuggestion(suggestion);
  };

  const handleDownloadDesign = () => {
    // Mock download functionality
    alert('Design downloaded successfully!');
  };

  const handleShareDesign = () => {
    // Mock share functionality
    alert('Design shared successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Decoration Designer</h1>
          <p className="text-gray-600">
            Create stunning event decorations with AI-powered design suggestions tailored to your preferences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Preferences Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <FaPalette className="mr-2 text-purple-600" />
                Design Preferences
              </h2>

              <div className="space-y-4">
                {/* Event Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Event Type
                  </label>
                  <select
                    name="eventType"
                    value={decorationPreferences.eventType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {eventTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                {/* Theme */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Theme
                  </label>
                  <select
                    name="theme"
                    value={decorationPreferences.theme}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {themes.map(theme => (
                      <option key={theme.value} value={theme.value}>{theme.label}</option>
                    ))}
                  </select>
                </div>

                {/* Color Scheme */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color Scheme
                  </label>
                  <select
                    name="colorScheme"
                    value={decorationPreferences.colorScheme}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {colorSchemes.map(scheme => (
                      <option key={scheme.value} value={scheme.value}>{scheme.label}</option>
                    ))}
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={decorationPreferences.budget}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {budgetRanges.map(range => (
                      <option key={range.value} value={range.value}>{range.label}</option>
                    ))}
                  </select>
                </div>

                {/* Guest Count */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    name="guestCount"
                    value={decorationPreferences.guestCount}
                    onChange={handleInputChange}
                    placeholder="Enter guest count"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Venue Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Venue Type
                  </label>
                  <select
                    name="venueType"
                    value={decorationPreferences.venueType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {venueTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                {/* Generate Button */}
                <button
                  onClick={generateAISuggestions}
                  disabled={isGenerating}
                  className="w-full bg-purple-600 text-white py-3 px-4 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <FaMagic className="mr-2" />
                      Generate AI Designs
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* AI Suggestions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            {aiSuggestions.length === 0 && !isGenerating ? (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <FaLightbulb className="mx-auto text-6xl text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Create Magic?</h3>
                <p className="text-gray-600">
                  Fill in your preferences and let our AI generate stunning decoration designs tailored just for you.
                </p>
              </div>
            ) : isGenerating ? (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">AI is Creating Your Designs</h3>
                <p className="text-gray-600">
                  Analyzing your preferences and generating personalized decoration suggestions...
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">AI-Generated Designs</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiSuggestions.map((suggestion) => (
                    <motion.div
                      key={suggestion.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className={`bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transition-all duration-200 ${
                        selectedSuggestion?.id === suggestion.id ? 'ring-2 ring-purple-500' : 'hover:shadow-xl'
                      }`}
                      onClick={() => handleSuggestionSelect(suggestion)}
                    >
                      <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                        <img
                          src={suggestion.image}
                          alt={suggestion.title}
                          className="w-full h-full object-cover rounded-t-lg"
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{suggestion.title}</h3>
                          <div className="flex items-center">
                            <FaStar className="text-yellow-400 mr-1" />
                            <span className="text-sm text-gray-600">{suggestion.rating}</span>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-4">{suggestion.description}</p>

                        <div className="mb-4">
                          <p className="text-lg font-bold text-purple-600">{suggestion.estimatedCost}</p>
                        </div>

                        <div className="space-y-1">
                          <p className="text-sm font-medium text-gray-700">Key Elements:</p>
                          <ul className="text-sm text-gray-600">
                            {suggestion.elements.slice(0, 3).map((element, index) => (
                              <li key={index} className="flex items-center">
                                <span className="w-1 h-1 bg-purple-600 rounded-full mr-2"></span>
                                {element}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Selected Design Details */}
        {selectedSuggestion && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 bg-white rounded-lg shadow-lg p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">{selectedSuggestion.title}</h2>
              <div className="flex space-x-4">
                <button
                  onClick={handleDownloadDesign}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <FaDownload className="mr-2" />
                  Download
                </button>
                <button
                  onClick={handleShareDesign}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  <FaShare className="mr-2" />
                  Share
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <img
                  src={selectedSuggestion.image}
                  alt={selectedSuggestion.title}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <div className="flex items-center mb-4">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="text-lg font-semibold">{selectedSuggestion.rating}</span>
                  <span className="text-gray-600 ml-2">({Math.floor(Math.random() * 50) + 10} reviews)</span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Design Details</h3>
                <p className="text-gray-600 mb-6">{selectedSuggestion.description}</p>

                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Estimated Cost</h4>
                  <p className="text-2xl font-bold text-purple-600">{selectedSuggestion.estimatedCost}</p>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Complete Element List</h4>
                  <ul className="space-y-2">
                    {selectedSuggestion.elements.map((element, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                        {element}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AIDecorations;