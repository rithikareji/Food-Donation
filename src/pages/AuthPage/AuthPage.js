// src/pages/AuthPage/AuthPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './AuthPage.module.css';

const AuthPage = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const navigate = useNavigate();

  // State for form inputs (optional for this mock, but good practice)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); // For registration

  const handleLogin = (event) => {
    event.preventDefault();
    // In a real app: Send email/password to backend, get user ID/token
    // For this mock: Use a fixed user ID for login
    const mockUserId = 'rikki_2006';
    localStorage.setItem('loggedInUserId', mockUserId);
    alert(`Mock Login Successful! Logged in as User ID: ${mockUserId}`);
    navigate('/donate'); // Navigate to DonatePage after mock login
  };

  const handleRegister = (event) => {
    event.preventDefault();
    const newUserId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    localStorage.setItem('loggedInUserId', newUserId);
    alert(`Mock Registration Successful! New User ID: ${newUserId}`);
    navigate('/donate'); // Navigate to DonatePage after mock registration
  };

  return (
    <div className={styles.authPageContainer}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>Welcome to Foodshare</h1>
        <p className={styles.authTagline}>Login or Register to continue your journey</p>

        <div className={styles.authButtons}>
          <button
            className={`${styles.authButton} ${isLoginMode ? styles.activeButton : ''}`}
            onClick={() => setIsLoginMode(true)}
          >
            Log in
          </button>
          <button
            className={`${styles.authButton} ${!isLoginMode ? styles.activeButton : ''}`}
            onClick={() => setIsLoginMode(false)}
          >
            Register here
          </button>
        </div>

        {/* Login Form */}
        {isLoginMode && (
          <div className={styles.formContainer}>
            <h2 className={styles.formHeading}>Login</h2>
            <form className={styles.authForm} onSubmit={handleLogin}> {/* onSubmit for login */}
              <div className={styles.formGroup}>
                <label htmlFor="loginEmail" className={styles.formLabel}>Email</label>
                <input
                  type="email"
                  id="loginEmail"
                  className={styles.formInput}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="loginPassword" className={styles.formLabel}>Password</label>
                <input
                  type="password"
                  id="loginPassword"
                  className={styles.formInput}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className={styles.submitButton}>Log in</button>
            </form>
            <p className={styles.togglePrompt}>
              Don't have an account? <span onClick={() => setIsLoginMode(false)} className={styles.toggleLink}>Register here</span>
            </p>
          </div>
        )}

        {/* Register Form */}
        {!isLoginMode && (
          <div className={styles.formContainer}>
            <h2 className={styles.formHeading}>Register</h2>
            <form className={styles.authForm} onSubmit={handleRegister}> {/* onSubmit for register */}
              <div className={styles.formGroup}>
                <label htmlFor="registerName" className={styles.formLabel}>Name</label>
                <input
                  type="text"
                  id="registerName"
                  className={styles.formInput}
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="registerEmail" className={styles.formLabel}>Email</label>
                <input
                  type="email"
                  id="registerEmail"
                  className={styles.formInput}
                  placeholder="Enter your email"
                  value={email} // Using same email state for simplicity
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="registerPassword" className={styles.formLabel}>Password</label>
                <input
                  type="password"
                  id="registerPassword"
                  className={styles.formInput}
                  placeholder="Create password"
                  value={password} // Using same password state for simplicity
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="confirmPassword" className={styles.formLabel}>Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  className={styles.formInput}
                  placeholder="Confirm password"
                  // You might add a separate state for confirmPassword
                />
              </div>
              <button type="submit" className={styles.submitButton}>Register</button>
            </form>
            <p className={styles.togglePrompt}>
              Already have an account? <span onClick={() => setIsLoginMode(true)} className={styles.toggleLink}>Log in</span>
            </p>
          </div>
        )}

        <div className={styles.backToHome}>
          <Link to="/" className={styles.backLink}>Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;