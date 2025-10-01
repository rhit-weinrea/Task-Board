
import React from 'react';
import styles from "./sticker.module.css";

const Sticker = ({ color = 'rainbow' }) => {
  const stickerColors = {
    rainbow: '#ff6b6b', // Static red-pink color for rainbow
    gold: '#ffd700',
    silver: '#c0c0c0',
    red: '#ff3333',
    blue: '#3366ff', 
    green: '#33ff33',
    purple: '#9933ff'
  };

  const currentColor = stickerColors[color] || stickerColors.gold;

  return (
    <div 
      className={styles.sticker}
      style={{ 
        color: currentColor,
        textShadow: `0 0 8px ${currentColor}, 0 0 15px ${currentColor}, 0 0 25px ${currentColor}, 2px 2px 0px rgba(0,0,0,0.8)`
      }}
    >
      ★
    </div>
  );
};

export default Sticker;