import React, { useState, useRef, useEffect } from 'react';
import styles from './task-note.module.css';

const TaskNote = ({ task, onToggleComplete, onUpdateText, onAddSticker, onClearStickers, onRemoveSticker, onDeleteTask }) => {
  const [isEditing, setIsEditing] = useState(task.text === '');
  const [editText, setEditText] = useState(task.text);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleTaskDragStart = (e) => {
    e.dataTransfer.setData('application/json', JSON.stringify({
      type: 'task',
      taskId: task.id
    }));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleStickerDragStart = (e, sticker) => {
    e.stopPropagation();
    e.dataTransfer.setData('application/json', JSON.stringify({
      type: 'sticker',
      taskId: task.id,
      stickerId: sticker.id
    }));
    e.dataTransfer.effectAllowed = 'move';
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleClick = (e) => {
    if (isEditing) {
      e.stopPropagation();
      return;
    }
    onToggleComplete();
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditText(task.text);
  };

  const handleDeleteStickers = (e) => {
    e.stopPropagation();
    onClearStickers();
  };

  const handleDeleteTask = (e) => {
    e.stopPropagation();
    // Only allow deletion if the task has no text
    if (!task.text || task.text.trim() === '') {
      onDeleteTask();
    }
  };

  const handleSave = () => {
    if (editText.trim()) {
      onUpdateText(editText.trim());
      setIsEditing(false);
    } else {
      // If user saves empty text, delete the task
      onDeleteTask();
    }
  };

  const handleCancel = () => {
    if (task.text === '') {
      // If original task was empty and user cancels, delete it
      onDeleteTask();
    } else {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    try {
      const data = JSON.parse(e.dataTransfer.getData('application/json'));
      if (data.type === 'sticker') {
        // Calculate position relative to the task note
        const rect = e.currentTarget.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        // Account for sticker size to center it on the drop position
        // The sticker image is 30px x 30px, and the container has padding and scaling
        const stickerWidth = 30; // From CSS: .stickerImage width
        const stickerHeight = 30; // From CSS: .stickerImage height
        const stickerScale = 2; // From CSS: .customSticker transform: scale(2)
        
        // Calculate actual sticker dimensions after scaling
        const actualStickerWidth = stickerWidth * stickerScale;
        const actualStickerHeight = stickerHeight * stickerScale;
        
        // Adjust position to center the sticker on the mouse cursor
        const centeredX = mouseX - (actualStickerWidth / 2);
        const centeredY = mouseY - (actualStickerHeight / 2);
        
        // Convert to percentage for responsive positioning
        const xPercent = (centeredX / rect.width) * 100;
        const yPercent = (centeredY / rect.height) * 100;
        
        onAddSticker({
          src: data.src,
          name: data.name,
          stickerType: 'svg',
          id: Date.now(),
          x: Math.max(0, Math.min(85, xPercent)), // Keep within bounds, allowing closer to edges
          y: Math.max(0, Math.min(85, yPercent))  // Keep within bounds, allowing closer to edges
        });
      }
    } catch (error) {
      console.error('Invalid drag data:', error);
    }
  };

  return (
    <div 
      className={`${styles.taskNote} ${isDragOver ? styles.dragOver : ''} ${!task.text || task.text.trim() === '' ? styles.emptyNote : ''}`}
      style={{ backgroundColor: task.color }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      draggable={!isEditing}
      onDragStart={handleTaskDragStart}
    >
      {(!task.text || task.text.trim() === '') && (
        <button 
          className={styles.deleteButton}
          onClick={handleDeleteTask}
          title="Delete empty task"
        >
          ×
        </button>
      )}
      <div className={styles.taskContent}>
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className={styles.taskInput}
            placeholder="Enter task text..."
          />
        ) : (
          <h3 className={styles.taskText}>
            {task.text || 'Double-click to edit'}
          </h3>
        )}
        {task.stickers && task.stickers.map((sticker) => (
          <div
            key={sticker.id}
            className={styles.customSticker}
            style={{ 
              left: `${sticker.x}%`,
              top: `${sticker.y}%`
            }}
            title={`${sticker.name} - Drag to delete`}
            draggable={true}
            onDragStart={(e) => handleStickerDragStart(e, sticker)}
          >
              <img 
                src={sticker.src} 
                alt={sticker.name}
                className={styles.stickerImage}
                draggable={false}
              />

          </div>
        ))}

        {task.daysOverdue > 0 && (
          <div className={styles.overdueIndicator}>
            <div className={styles.overdueText}>
              {task.daysOverdue} day{task.daysOverdue > 1 ? 's' : ''} past due
            </div>
          </div>
        )}

        {task.movedFromDay && (
          <div className={styles.movedIndicator}>
            <div className={styles.movedText}>
              Moved from {task.movedFromDay}
            </div>
          </div>
        )}

    
      </div>
      <div className={styles.shadow}></div>
    </div>
  );
};

export default TaskNote;