// src/pages/SelectGroupPage/SelectGroupPage.js
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useLocation
import styles from './SelectGroupPage.module.css';
import VolunteerGroupCard from '../../components/VolunteerGroupCard/VolunteerGroupCard';
import mockVolunteerGroups from '../../data/mockVolunteerGroups';

const SelectGroupPage = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get location object to access state from previous page
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  // Get totalSelectedItems from the state passed by DonatePage
  // For this prototype, if you navigate directly to /select-group, totalItems will be 0
  const totalSelectedItems = location.state?.totalSelectedItems || 0;

  const handleGroupSelect = (groupId) => {
    setSelectedGroupId(groupId);
  };

  const handleNextClick = () => {
    const selectedGroup = mockVolunteerGroups.find(group => group.id === selectedGroupId);
    if (selectedGroup) {
      // Navigate to congratulations page, passing data via state
      navigate('/congratulations', {
        state: {
          groupName: selectedGroup.name,
          totalItems: totalSelectedItems // Pass the total items from previous page
        }
      });
    } else {
      alert('Please select a volunteer group.');
    }
  };

  return (
    <div className={styles.selectGroupPageContainer}>
      <h1 className={styles.pageTitle}>Select Volunteer Group</h1>

      <div className={styles.groupGrid}>
        {mockVolunteerGroups.map(group => (
          <VolunteerGroupCard
            key={group.id}
            group={group}
            isSelected={selectedGroupId === group.id}
            onSelect={handleGroupSelect}
          />
        ))}
      </div>

      <div className={styles.nextButtonContainer}>
        <button
          className={styles.nextButton}
          onClick={handleNextClick}
          disabled={!selectedGroupId}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default SelectGroupPage;