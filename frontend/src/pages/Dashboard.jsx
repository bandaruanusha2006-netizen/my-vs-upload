import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FaCalendarAlt, FaRupeeSign, FaMapMarkerAlt, FaPlus, FaEye } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({
    totalEvents: 0,
    upcomingEvents: 0,
    totalSpent: 0
  });

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockEvents = [
      {
        id: 1,
        title: 'Birthday Party',
        date: '2024-06-15',
        venue: 'Grand Hall',
        budget: 50000,
        status: 'planning'
      },
      {
        id: 2,
        title: 'Wedding Ceremony',
        date: '2024-07-20',
        venue: 'Royal Palace',
        budget: 200000,
        status: 'confirmed'
      }
    ];
    setEvents(mockEvents);
    setStats({
      totalEvents: mockEvents.length,
      upcomingEvents: mockEvents.filter(e => new Date(e.date) > new Date()).length,
      totalSpent: mockEvents.reduce((sum, e) => sum + e.budget, 0)
    });
  }, []);

  const quickActions = [
    {
      title: 'Plan New Event',
      description: 'Create a new event with AI assistance',
      icon: <FaPlus className="text-2xl text-white" />,
      link: '/plan-event',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'Budget Calculator',
      description: 'Calculate costs for your event',
      icon: <FaRupeeSign className="text-2xl text-white" />,
      link: '/budget-calculator',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'AI Decorations',
      description: 'Generate decoration ideas',
      icon: <FaEye className="text-2xl text-white" />,
      link: '/ai-decorations',
      color: 'bg-pink-600 hover:bg-pink-700'
    },
    {
      title: 'Browse Venues',
      description: 'Find the perfect venue',
      icon: <FaMapMarkerAlt className="text-2xl text-white" />,
      link: '/venues',
      color: 'bg-green-600 hover:bg-green-700'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name || 'User'}!
          </h1>
          <p className="text-gray-600">
            Here's an overview of your events and planning activities.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <FaCalendarAlt className="text-purple-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Events</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalEvents}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <FaCalendarAlt className="text-blue-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-900">{stats.upcomingEvents}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <FaRupeeSign className="text-green-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Budget</p>
                <p className="text-2xl font-bold text-gray-900">₹{stats.totalSpent.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className={`${action.color} rounded-lg p-6 text-white transition-colors`}
              >
                <div className="flex items-center mb-4">
                  {action.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                <p className="text-sm opacity-90">{action.description}</p>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Recent Events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Events</h2>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {events.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {events.map((event) => (
                  <div key={event.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                        <p className="text-gray-600 flex items-center mt-1">
                          <FaCalendarAlt className="mr-2" />
                          {new Date(event.date).toLocaleDateString()}
                          <span className="mx-2">•</span>
                          <FaMapMarkerAlt className="mr-2" />
                          {event.venue}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">₹{event.budget.toLocaleString()}</p>
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                          event.status === 'confirmed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {event.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <FaCalendarAlt className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No events yet</h3>
                <p className="text-gray-600 mb-4">Start planning your first event with AI assistance.</p>
                <Link
                  to="/plan-event"
                  className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                >
                  Plan Your First Event
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;