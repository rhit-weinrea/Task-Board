import React from "react";
import { Link } from "react-router-dom";
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.homePage}>
      <div className={styles.homeContent}>
        <div className={styles.header}>
          <h1 className={styles.title}>📋 Task Board</h1>
          <p className={styles.subtitle}>
            Your personal productivity companion
          </p>
        </div>
        
        <div className={styles.features}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📝</div>
            <h3>Organize Tasks</h3>
            <p>Create and manage your daily tasks with an intuitive cork board interface</p>
          </div>
          
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>⭐</div>
            <h3>Earn Stickers</h3>
            <p>Reward yourself with colorful stickers when you complete tasks</p>
          </div>
          
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📊</div>
            <h3>Track Progress</h3>
            <p>View your completed tasks and track your productivity over time</p>
          </div>
        </div>
        
        <div className={styles.navigation}>
          <Link to="/task-board" className={styles.primaryButton}>
            🚀 Start Organizing
          </Link>
          <Link to="/profile" className={styles.secondaryButton}>
            👤 View Profile
          </Link>
        </div>
        
        <div className={styles.footer}>
          <p>Built with React & Electron</p>
        </div>
      </div>
    </div>
  );
}

export default App;
