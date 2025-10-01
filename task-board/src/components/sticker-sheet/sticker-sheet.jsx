import React from 'react';
import styles from './sticker-sheet.module.css';

const StickerSheet = () => {
  const stickerOptions = [
    { id: 1, name: 'Sticker 1', src: '/stickers/1.svg' },
    { id: 2, name: 'Sticker 2', src: '/stickers/2.svg' },
    { id: 3, name: 'Sticker 3', src: '/stickers/3.svg' },
    { id: 4, name: 'Sticker 4', src: '/stickers/4.svg' },
    { id: 5, name: 'Sticker 5', src: '/stickers/5.svg' },
    { id: 6, name: 'Sticker 6', src: '/stickers/6.svg' },
    { id: 7, name: 'Sticker 7', src: '/stickers/7.svg' },
  ];

  const handleDragStart = (e, sticker) => {
    e.dataTransfer.setData('application/json', JSON.stringify({
      type: 'sticker',
      src: sticker.src,
      name: sticker.name,
      id: sticker.id
    }));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const renderStickerRow = (rowStickers, rowIndex) => (
    <div key={rowIndex} className={styles.stickerRow}>
      {rowStickers.map((sticker) => (
        <div
          key={sticker.id}
          className={styles.dragSticker}
          draggable={true}
          onDragStart={(e) => handleDragStart(e, sticker)}
          title={sticker.name}
        >
          <img 
            src={sticker.src} 
            alt={sticker.name}
            className={styles.stickerImage}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );

  // Split stickers into rows of 4
  const stickerRows = [];
  for (let i = 0; i < stickerOptions.length; i += 4) {
    stickerRows.push(stickerOptions.slice(i, i + 4));
  }

  return (
    <div className={styles.stickerSheet}>
      <div className={styles.stickerSheetHeader}>
        <h3 className={styles.title}>Sticker Sheet</h3>
        <p className={styles.instructions}>Drag stickers onto tasks!</p>
      </div>
      <div className={styles.stickerGrid}>
        {stickerRows.map((row, index) => renderStickerRow(row, index))}
      </div>
    </div>
  );
};

export default StickerSheet;