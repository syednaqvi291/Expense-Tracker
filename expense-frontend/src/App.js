import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Overview from './components/Overview';
import Login from './components/Login';
import DashboardMain from './components/DashboardMain';

function App() {
  // Check if token exists to verify login
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        {/* 1. Website Landing Page */}
        <Route path="/" element={<Overview />} />
        
        {/* 2. Login / Signup Page */}
        <Route path="/login" element={<Login />} />
        
        {/* 3. Protected Dashboard (login ) */}
        <Route 
          path="/dashboard" 
          element={isAuthenticated ? <DashboardMain /> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;