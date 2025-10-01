import React from 'react';
import styles from './day-of-week.module.css';

const DayOfWeek = ({ currentDay }) => {
  const dayColors = {
    'Monday': '#ff6b6b',    // Red
    'Tuesday': '#ffa726',   // Orange  
    'Wednesday': '#ffeb3b', // Yellow
    'Thursday': '#66bb6a',  // Green
    'Friday': '#42a5f5',    // Blue
    'Saturday': '#ab47bc',  // Purple
    'Sunday': '#ef5350',    // Pink
  };

  return (
    <div className={styles.dayContainer}>
      <div 
        className={styles.dayLabel}
        style={{ color: dayColors[currentDay] }}
      >
        {currentDay}
      </div>
    </div>
  );
};

export default DayOfWeek;