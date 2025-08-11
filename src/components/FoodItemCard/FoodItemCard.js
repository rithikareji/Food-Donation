// src/components/FoodItemCard/FoodItemCard.js
import React from 'react';
import styles from './FoodItemCard.module.css';

const FoodItemCard = ({ food, quantity, onQuantityChange }) => {
  const handleIncrease = () => {
    onQuantityChange(food.id, quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 0) {
      onQuantityChange(food.id, quantity - 1);
    }
  };

  return (
    <div className={styles.card}>
      <img src={food.image} alt={food.name} className={styles.image} />
      <h3 className={styles.name}>{food.name}</h3>
      {/* <p className={styles.description}>{food.description}</p> */} {/* Optional description */}
      <div className={styles.quantityControl}>
        <button className={styles.quantityButton} onClick={handleDecrease}>-</button>
        <span className={styles.quantity}>{quantity}</span>
        <button className={styles.quantityButton} onClick={handleIncrease}>+</button>
      </div>
    </div>
  );
};

export default FoodItemCard;