import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import HomePage from './pages/HomePage/HomePage';
import DonatePage from './pages/DonatePage/DonatePage';
import AuthPage from './pages/AuthPage/AuthPage';
import SelectGroupPage from './pages/SelectGroupPage/SelectGroupPage';
import CongratulationsPage from './pages/CongratulationsPage/CongratulationsPage';
import DashboardPage from './pages/DashboardPage/DashboardPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/select-group" element={<SelectGroupPage />} />
          <Route path="/congratulations" element={<CongratulationsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} /> {/* New route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;