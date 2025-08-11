// src/pages/CongratulationsPage/CongratulationsPage.js
import React, { useEffect, useRef } from 'react'; // Import useRef
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './CongratulationsPage.module.css';
import qrCodeImage from '../../assets/images/qr-code.png';

const CongratulationsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { groupName, totalItems } = location.state || { groupName: 'a group', totalItems: 'your' };

  // Use a ref to store the donationId. This ensures it's stable across re-renders
  // within the same logical "mount" phase of the component, even with StrictMode.
  const donationIdRef = useRef(`FSD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
  const donationId = donationIdRef.current; // Get the current value from the ref

  useEffect(() => {
    // Only save if the donationId is new or hasn't been processed yet for this render cycle
    // We can use a flag or a simple check for existence in localStorage
    const existingDonations = JSON.parse(localStorage.getItem('myDonations')) || [];

    // Check if a donation with this specific ID already exists
    const donationAlreadyExists = existingDonations.some(d => d.id === donationId);

    if (donationAlreadyExists) {
      console.log(`Donation with ID ${donationId} already exists in localStorage. Skipping duplicate save.`);
      return; // Do not save again
    }

    const loggedInUserId = localStorage.getItem('loggedInUserId');

    if (!loggedInUserId) {
      console.warn("No user ID found. Donation will not be associated with an account.");
      // You might want to handle this more robustly, e.g., redirect to login.
    }

    const newDonation = {
      id: donationId, // Use the generated ID
      userId: loggedInUserId,
      status: 'Pending',
      items: 'Assorted Food', // Simplified, could be detailed items
      quantity: totalItems,
      group: groupName,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    };

    localStorage.setItem('myDonations', JSON.stringify([...existingDonations, newDonation]));
    console.log(`Donation with ID ${donationId} saved to localStorage.`);

  }, [donationId, groupName, totalItems]); // Dependencies for useEffect

  const handleViewDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className={styles.congratulationsPageContainer}>
      <div className={styles.contentBox}>
        <h1 className={styles.title}>Thank You for Your Donation!</h1>
        <p className={styles.message}>
          Your generous contribution of **{totalItems}** items has been successfully registered to **{groupName}**.
        </p>

        <div className={styles.qrCodeSection}>
          <p className={styles.qrText}>Scan this QR code to view donation details:</p>
          <img src={qrCodeImage} alt="QR Code" className={styles.qrCode} />
          <p className={styles.donationId}>Donation ID: <strong>{donationId}</strong></p>
        </div>

        <button className={styles.dashboardButton} onClick={handleViewDashboard}>
          View Dashboard
        </button>
      </div>
    </div>
  );
};

export default CongratulationsPage;