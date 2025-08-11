// src/pages/DashboardPage/DashboardPage.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate for logout redirect
import styles from './DashboardPage.module.css';
import DonationCard from '../../components/DonationCard/DonationCard';

const DashboardPage = () => {
  const [donations, setDonations] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null); // State to store current user ID
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUserId = localStorage.getItem('loggedInUserId');
    if (loggedInUserId) {
      setCurrentUserId(loggedInUserId);
      const storedDonations = JSON.parse(localStorage.getItem('myDonations')) || [];
      // Filter donations to show only those belonging to the current user
      const userDonations = storedDonations.filter(donation => donation.userId === loggedInUserId);
      setDonations(userDonations);
    } else {
      // If no user is logged in, redirect to login page
      navigate('/login', { replace: true });
    }
  }, [navigate]); // navigate is a stable function, but good to include

  const handleLogout = () => {
    localStorage.removeItem('loggedInUserId'); // Clear the user ID
    setCurrentUserId(null); // Clear state
    alert('You have been logged out.');
    navigate('/login'); // Redirect to login page after logout
  };

  return (
    <div className={styles.dashboardPageContainer}>
      <header className={styles.header}>
        <h1 className={styles.pageTitle}>My Donations</h1>
        <div className={styles.headerActions}>
          {currentUserId && <span className={styles.loggedInUser}>Logged in as: {currentUserId.substring(0, 10)}...</span>}
          <Link to="/" className={styles.homeLink}>Home</Link>
          {currentUserId && ( // Show logout button only if logged in
            <button onClick={handleLogout} className={styles.logoutButton}>
              Logout
            </button>
          )}
        </div>
      </header>

      {donations.length === 0 ? (
        <p className={styles.noDonationsMessage}>
          You haven't made any donations yet as this user. <Link to="/donate">Start donating!</Link>
        </p>
      ) : (
        <div className={styles.donationsGrid}>
          {donations.slice().reverse().map(donation => (
            <DonationCard key={donation.id} donation={donation} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;