// src/components/VolunteerGroupCard/VolunteerGroupCard.js
import React from 'react';
import styles from './VolunteerGroupCard.module.css';

const VolunteerGroupCard = ({ group, isSelected, onSelect }) => {
  return (
    <div
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={() => onSelect(group.id)} // Select this group on click
    >
      <img src={group.image} alt={group.name} className={styles.image} />
      <div className={styles.info}>
        <h3 className={styles.name}>{group.name}</h3>
        <p className={styles.location}>{group.location}</p>
        <p className={styles.description}>{group.description}</p>
        {isSelected && (
          <div className={styles.checkmark}>✔</div> // Simple checkmark when selected
        )}
      </div>
    </div>
  );
};

export default VolunteerGroupCard;