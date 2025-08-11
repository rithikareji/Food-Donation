// src/components/DonationCard/DonationCard.js
import React from 'react';
import styles from './DonationCard.module.css';

const DonationCard = ({ donation }) => {
  // Determine status color
  let statusClass = '';
  switch (donation.status.toLowerCase()) {
    case 'pending':
      statusClass = styles.statusPending;
      break;
    case 'accepted':
      statusClass = styles.statusAccepted;
      break;
    case 'completed':
      statusClass = styles.statusCompleted;
      break;
    default:
      statusClass = '';
  }

  const handleViewStatus = () => {
    alert(`Viewing detailed status for Donation ID: ${donation.id}\nStatus: ${donation.status}\nGroup: ${donation.group}`);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={`${styles.status} ${statusClass}`}>{donation.status}</span>
        <span className={styles.date}>{donation.date}</span>
      </div>
      <div className={styles.details}>
        <p className={styles.detailItem}><strong>ID:</strong> {donation.id}</p>
        <p className={styles.detailItem}><strong>Item:</strong> {donation.items}</p>
        <p className={styles.detailItem}><strong>Quantity:</strong> {donation.quantity}</p>
        <p className={styles.detailItem}><strong>Group:</strong> {donation.group}</p>
      </div>
      <button className={styles.viewStatusButton} onClick={handleViewStatus}>
        View Status
      </button>
    </div>
  );
};

export default DonationCard;