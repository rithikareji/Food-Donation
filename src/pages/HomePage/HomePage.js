import React from 'react';
import { Link } from 'react-router-dom'; // Make sure Link is imported
import styles from './HomePage.module.css';
import homeFoodImage from '../../assets/images/home-food.jpeg'; // Adjust path if needed

const HomePage = () => {
  return (
    <div className={styles.homePageContainer}>
      {/* Left Section: Food Image and App Description */}
      <div className={styles.leftPanel}>
        <img src={homeFoodImage} alt="Assorted food items" className={styles.foodImage} />
        <div className={styles.appDescription}>
          <h1 className={styles.appName}>Foodshare</h1>
          <p className={styles.appTagline}>
            App that helps to reduce food waste and extend those who needs it
          </p>
          {/* <Link to="/donate" className={styles.getStartedButton}> */}
          {/* Get Started                                             */}
          {/* </Link>                                                 */}
        </div>
      </div>

      {/* Right Section: How It Works and Authentication */}
      <div className={styles.rightPanel}>
        <h2 className={styles.howItWorksTitle}>How It Works?</h2>

        <div className={styles.stepsContainer}>
          <div className={styles.step}>
            <div className={styles.stepIconContainer}>
              <img src={homeFoodImage} alt="Step 1 Icon" className={styles.stepIcon} />
            </div>
            <div className={styles.stepContent}>
              <span className={styles.stepNumber}>Step 1</span>
              <p className={styles.stepDescription}>Select the food and quantity</p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.stepIconContainer}>
              <img src={homeFoodImage} alt="Step 2 Icon" className={styles.stepIcon} />
            </div>
            <div className={styles.stepContent}>
              <span className={styles.stepNumber}>Step 2</span>
              <p className={styles.stepDescription}>Select a volunteer group</p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.stepIconContainer}>
              <img src={homeFoodImage} alt="Step 3 Icon" className={styles.stepIcon} />
            </div>
            <div className={styles.stepContent}>
              <span className={styles.stepNumber}>Step 3</span>
              <p className={styles.stepDescription}>Food donation goes live to NGO</p>
            </div>
          </div>
        </div>

        <div className={styles.authButtons}>
          {/* Change buttons to Link components */}
          <Link to="/login" className={styles.loginButton}> {/* Use Link for navigation */}
            Log in
          </Link>
          <Link to="/login" className={styles.registerButton}> {/* Use Link for navigation */}
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;