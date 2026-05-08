import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import EventPlanning from './pages/EventPlanning';
import BudgetCalculator from './pages/BudgetCalculator';
import AIDecorations from './pages/AIDecorations';
import Venues from './pages/Venues';
import AdminPanel from './pages/AdminPanel';

// Context
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/plan-event" element={<EventPlanning />} />
              <Route path="/budget-calculator" element={<BudgetCalculator />} />
              <Route path="/ai-decorations" element={<AIDecorations />} />
              <Route path="/venues" element={<Venues />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </motion.main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;