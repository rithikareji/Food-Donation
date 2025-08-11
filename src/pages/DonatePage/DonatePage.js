
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './DonatePage.module.css';
import FoodItemCard from '../../components/FoodItemCard/FoodItemCard';
import mockFoodData from '../../data/mockFoodData';

const DonatePage = () => {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState(() => {
    const initialQuantities = {};
    mockFoodData.forEach(food => {
      initialQuantities[food.id] = 0;
    });
    return initialQuantities;
  });

  const handleQuantityChange = (foodId, newQuantity) => {
    setQuantities(prevQuantities => ({
      ...prevQuantities,
      [foodId]: newQuantity,
    }));
  };

  const totalSelectedItems = Object.values(quantities).reduce((acc, qty) => acc + qty, 0);

  const handleNextClick = () => {
    if (totalSelectedItems > 0) {
      navigate('/select-group', { state: { totalSelectedItems: totalSelectedItems } });
    } else {
      alert('Please select at least one food item to donate.');
    }
  };

  return (
    <div className={styles.donatePageContainer}>
      <h1 className={styles.pageTitle}>I want to donate food</h1>

      <div className={styles.foodGrid}>
        {mockFoodData.map(food => (
          <FoodItemCard
            key={food.id}
            food={food}
            quantity={quantities[food.id]}
            onQuantityChange={handleQuantityChange}
          />
        ))}
      </div>

      <div className={styles.nextButtonContainer}>
        <button
          className={styles.nextButton}
          onClick={handleNextClick}
          disabled={totalSelectedItems === 0}
        >
          Next ({totalSelectedItems} items selected)
        </button>
      </div>
    </div>
  );
};

export default DonatePage;