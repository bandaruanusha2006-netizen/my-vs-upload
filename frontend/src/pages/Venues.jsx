import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaRupeeSign, FaStar, FaSearch, FaFilter } from 'react-icons/fa';

const Venues = () => {
  const [venues, setVenues] = useState([]);
  const [filteredVenues, setFilteredVenues] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    capacity: '',
    priceRange: '',
    venueType: '',
    amenities: []
  });
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const locations = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad', 'Kolkata', 'Ahmedabad', 'Amalapuram'
  ];

  const capacityRanges = [
    { value: '50-100', label: '50-100 guests' },
    { value: '100-300', label: '100-300 guests' },
    { value: '300-500', label: '300-500 guests' },
    { value: '500+', label: '500+ guests' }
  ];

  const priceRanges = [
    { value: '0-50000', label: 'Under ₹50,000' },
    { value: '50000-100000', label: '₹50,000 - ₹1,00,000' },
    { value: '100000-200000', label: '₹1,00,000 - ₹2,00,000' },
    { value: '200000+', label: 'Above ₹2,00,000' }
  ];

  const venueTypes = [
    'Banquet Hall', 'Function Hall', 'Hotel', 'Resort', 'Garden', 'Beach', 'Rooftop', 'Heritage Venue'
  ];

  const amenities = [
    'Parking', 'Catering', 'AC', 'Sound System', 'Lighting', 'Bridal Room', 'Power Backup', 'WiFi'
  ];

  // Mock venue data
  useEffect(() => {
    const mockVenues = [
      {
        id: 1,
        name: 'Grand Palace Banquet',
        location: 'Mumbai',
        capacity: 500,
        pricePerDay: 150000,
        venueType: 'Banquet Hall',
        rating: 4.8,
        reviews: 245,
        description: 'Luxurious banquet hall with modern amenities and elegant decor perfect for weddings and corporate events.',
        amenities: ['Parking', 'Catering', 'AC', 'Sound System', 'Lighting', 'Bridal Room', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-15', '2024-02-16', '2024-02-22']
      },
      {
        id: 2,
        name: 'Seaside Resort',
        location: 'Goa',
        capacity: 200,
        pricePerDay: 250000,
        venueType: 'Resort',
        rating: 4.6,
        reviews: 189,
        description: 'Beautiful beachfront resort with stunning ocean views, perfect for destination weddings.',
        amenities: ['Parking', 'Catering', 'AC', 'Sound System', 'Lighting', 'WiFi', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-10', '2024-02-11', '2024-02-17']
      },
      {
        id: 3,
        name: 'Royal Garden Palace',
        location: 'Delhi',
        capacity: 300,
        pricePerDay: 120000,
        venueType: 'Garden',
        rating: 4.4,
        reviews: 156,
        description: 'Spacious garden venue with traditional Indian architecture and lush green surroundings.',
        amenities: ['Parking', 'Catering', 'Sound System', 'Lighting', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-20', '2024-02-21', '2024-02-25']
      },
      {
        id: 4,
        name: 'Skyline Rooftop',
        location: 'Bangalore',
        capacity: 150,
        pricePerDay: 80000,
        venueType: 'Rooftop',
        rating: 4.7,
        reviews: 98,
        description: 'Modern rooftop venue with panoramic city views, ideal for intimate celebrations.',
        amenities: ['Parking', 'Catering', 'AC', 'Sound System', 'Lighting', 'WiFi', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-12', '2024-02-13', '2024-02-18']
      },
      {
        id: 5,
        name: 'Heritage Haveli',
        location: 'Jaipur',
        capacity: 400,
        pricePerDay: 180000,
        venueType: 'Heritage Venue',
        rating: 4.9,
        reviews: 312,
        description: 'Historic haveli with royal architecture, perfect for traditional weddings and cultural events.',
        amenities: ['Parking', 'Catering', 'Sound System', 'Lighting', 'Bridal Room', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-14', '2024-02-19', '2024-02-23']
      },
      {
        id: 6,
        name: 'Lakeview Resort',
        location: 'Pune',
        capacity: 250,
        pricePerDay: 95000,
        venueType: 'Resort',
        rating: 4.5,
        reviews: 134,
        description: 'Serene lakeside resort with natural beauty and modern facilities.',
        amenities: ['Parking', 'Catering', 'AC', 'Sound System', 'Lighting', 'WiFi', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-16', '2024-02-17', '2024-02-24']
      },
      {
        id: 7,
        name: 'Amalapuram Grand Function Hall',
        location: 'Amalapuram',
        capacity: 250,
        pricePerDay: 85000,
        venueType: 'Function Hall',
        rating: 4.6,
        reviews: 78,
        description: 'Spacious function hall in Amalapuram with modern lighting, sound systems and comfortable seating.',
        amenities: ['Parking', 'Catering', 'AC', 'Sound System', 'Lighting', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1522098543979-ffc7f79d2b0d?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-18', '2024-02-19', '2024-02-24']
      },
      {
        id: 8,
        name: 'Amalapuram Regency Hall',
        location: 'Amalapuram',
        capacity: 350,
        pricePerDay: 110000,
        venueType: 'Function Hall',
        rating: 4.7,
        reviews: 102,
        description: 'Elegant function hall with banquet seating, stage area and premium catering support for weddings and large events.',
        amenities: ['Parking', 'Catering', 'AC', 'Sound System', 'Lighting', 'Bridal Room', 'Power Backup'],
        images: ['https://images.unsplash.com/photo-1515481696091-61ea8d140ac5?w=400&h=300&fit=crop&crop=center', 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400&h=300&fit=crop&crop=center'],
        availability: ['2024-02-20', '2024-02-21', '2024-02-27']
      }
    ];

    setTimeout(() => {
      setVenues(mockVenues);
      setFilteredVenues(mockVenues);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    filterVenues(e.target.value, filters);
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    filterVenues(searchTerm, newFilters);
  };

  const handleAmenityToggle = (amenity) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];

    const newFilters = { ...filters, amenities: newAmenities };
    setFilters(newFilters);
    filterVenues(searchTerm, newFilters);
  };

  const filterVenues = (search, currentFilters) => {
    let filtered = venues.filter(venue => {
      const lowerSearch = search.toLowerCase();
      const normalizedSearch = lowerSearch
        .replace(/\b(nearby|near|closest|find|search|the|a|an|in|nearby)\b/g, '')
        .trim();

      const searchWords = normalizedSearch.split(/\s+/).filter(Boolean);
      const venueText = [
        venue.name,
        venue.location,
        venue.venueType,
        venue.description,
        venue.amenities.join(' ')
      ].join(' ').toLowerCase();

      const matchesSearch = searchWords.length === 0 ||
        searchWords.every(word => {
          const normalizedWord = word.endsWith('s') ? word.slice(0, -1) : word;
          return venueText.includes(word) || venueText.includes(normalizedWord);
        });

      const matchesLocation = !currentFilters.location ||
        venue.location.toLowerCase().includes(currentFilters.location.toLowerCase());

      const matchesCapacity = !currentFilters.capacity || (
        currentFilters.capacity === '50-100' && venue.capacity >= 50 && venue.capacity <= 100 ||
        currentFilters.capacity === '100-300' && venue.capacity >= 100 && venue.capacity <= 300 ||
        currentFilters.capacity === '300-500' && venue.capacity >= 300 && venue.capacity <= 500 ||
        currentFilters.capacity === '500+' && venue.capacity >= 500
      );

      const matchesPrice = !currentFilters.priceRange || (
        currentFilters.priceRange === '0-50000' && venue.pricePerDay < 50000 ||
        currentFilters.priceRange === '50000-100000' && venue.pricePerDay >= 50000 && venue.pricePerDay <= 100000 ||
        currentFilters.priceRange === '100000-200000' && venue.pricePerDay >= 100000 && venue.pricePerDay <= 200000 ||
        currentFilters.priceRange === '200000+' && venue.pricePerDay > 200000
      );

      const matchesType = !currentFilters.venueType || venue.venueType === currentFilters.venueType;

      const matchesAmenities = currentFilters.amenities.length === 0 ||
                              currentFilters.amenities.every(amenity => venue.amenities.includes(amenity));

      return matchesSearch && matchesLocation && matchesCapacity && matchesPrice && matchesType && matchesAmenities;
    });

    setFilteredVenues(filtered);
  };

  const handleVenueSelect = (venue) => {
    setSelectedVenue(venue);
  };

  const handleBookVenue = () => {
    // Mock booking functionality
    alert(`Booking request sent for ${selectedVenue.name}! Our team will contact you shortly.`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Perfect Venue</h1>
          <p className="text-gray-600">
            Discover and book the best venues for your special event across India.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-lg shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search venues by name, location, or type..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>

              <select
                value={filters.capacity}
                onChange={(e) => handleFilterChange('capacity', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Any Capacity</option>
                {capacityRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>

              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Any Budget</option>
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>

              <select
                value={filters.venueType}
                onChange={(e) => handleFilterChange('venueType', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                {venueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Amenities Filter */}
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Amenities:</p>
            <div className="flex flex-wrap gap-2">
              {amenities.map(amenity => (
                <button
                  key={amenity}
                  onClick={() => handleAmenityToggle(amenity)}
                  className={`px-3 py-1 text-sm rounded-full border ${
                    filters.amenities.includes(amenity)
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400'
                  }`}
                >
                  {amenity}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Venue List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="space-y-6">
              {filteredVenues.length === 0 ? (
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                  <FaSearch className="mx-auto text-6xl text-gray-300 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No venues found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search criteria or filters to find more venues.
                  </p>
                </div>
              ) : (
                filteredVenues.map((venue) => (
                  <motion.div
                    key={venue.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transition-all duration-200 ${
                      selectedVenue?.id === venue.id ? 'ring-2 ring-purple-500' : 'hover:shadow-xl'
                    }`}
                    onClick={() => handleVenueSelect(venue)}
                  >
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <img
                          src={venue.images[0]}
                          alt={venue.name}
                          className="w-full h-48 md:h-full object-cover"
                        />
                      </div>

                      <div className="md:w-2/3 p-6">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{venue.name}</h3>
                            <p className="text-gray-600 flex items-center mt-1">
                              <FaMapMarkerAlt className="mr-1" />
                              {venue.location}
                            </p>
                          </div>
                          <div className="flex items-center">
                            <FaStar className="text-yellow-400 mr-1" />
                            <span className="font-semibold">{venue.rating}</span>
                            <span className="text-gray-600 text-sm ml-1">({venue.reviews})</span>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-4">{venue.description}</p>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <FaUsers className="mr-1" />
                              {venue.capacity} guests
                            </span>
                            <span className="flex items-center">
                              <FaRupeeSign className="mr-1" />
                              {venue.pricePerDay.toLocaleString()}/day
                            </span>
                            <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                              {venue.venueType}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {venue.amenities.slice(0, 4).map((amenity, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {amenity}
                            </span>
                          ))}
                          {venue.amenities.length > 4 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              +{venue.amenities.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>

          {/* Venue Details Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-1"
          >
            {selectedVenue ? (
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Venue Details</h2>

                <div className="space-y-4">
                  <div>
                    <img
                      src={selectedVenue.images[0]}
                      alt={selectedVenue.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <h3 className="text-lg font-semibold text-gray-900">{selectedVenue.name}</h3>
                    <p className="text-gray-600 flex items-center">
                      <FaMapMarkerAlt className="mr-1" />
                      {selectedVenue.location}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span className="font-semibold">{selectedVenue.rating}</span>
                      <span className="text-gray-600 text-sm ml-1">({selectedVenue.reviews} reviews)</span>
                    </div>
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                      {selectedVenue.venueType}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <FaUsers className="mx-auto text-purple-600 mb-1" />
                      <p className="text-sm text-gray-600">Capacity</p>
                      <p className="font-semibold">{selectedVenue.capacity} guests</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <FaRupeeSign className="mx-auto text-purple-600 mb-1" />
                      <p className="text-sm text-gray-600">Price/Day</p>
                      <p className="font-semibold">₹{selectedVenue.pricePerDay.toLocaleString()}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                    <p className="text-sm text-gray-600">{selectedVenue.description}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Amenities</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedVenue.amenities.map((amenity, index) => (
                        <span key={index} className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Available Dates</h4>
                    <div className="space-y-1">
                      {selectedVenue.availability.map((date, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <FaCalendarAlt className="mr-2 text-purple-600" />
                          {new Date(date).toLocaleDateString('en-IN', {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleBookVenue}
                    className="w-full bg-purple-600 text-white py-3 px-4 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                  >
                    Request Booking
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center sticky top-8">
                <FaMapMarkerAlt className="mx-auto text-6xl text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a Venue</h3>
                <p className="text-gray-600">
                  Click on any venue from the list to view detailed information and booking options.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Venues;