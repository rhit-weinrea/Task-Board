import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './task-board.module.css';
import TaskNote from '../task-note/task-note';
import DayOfWeek from '../day-of-week/day-of-week';
import StickerSheet from '../sticker-sheet/sticker-sheet';
import { useTask } from '../../context/TaskContext';

const TaskBoard = () => {
  const { 
    tasks, 
    addTask, 
    updateTask, 
    deleteTask, 
    days,
    hasStickers 
  } = useTask();

  const noteColors = [
    '#fff59d', // Light yellow
    '#fff176', // Yellow  
    '#ffeb3b', // Bright yellow
    '#ffe082', // Light amber
  ];

  const getRandomColor = () => {
    return noteColors[Math.floor(Math.random() * noteColors.length)];
  };

  // Get current day index based on today's actual day
  const getCurrentDayIndex = () => {
    const today = new Date();
    const jsDay = today.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    // Convert to our days array format (0 = Monday, 1 = Tuesday, ..., 6 = Sunday)
    return jsDay === 0 ? 6 : jsDay - 1;
  };

  const [currentDayIndex, setCurrentDayIndex] = useState(getCurrentDayIndex());

  const currentDay = days[currentDayIndex];
  const currentDayTasks = tasks.filter(task => task.day === currentDay);

  const toggleTaskCompletion = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    updateTask(taskId, { completed: !task.completed });
  };

  const updateTaskText = (taskId, newText) => {
    updateTask(taskId, { text: newText });
  };

  const addStickerToTask = (taskId, sticker) => {
    const task = tasks.find(t => t.id === taskId);
    updateTask(taskId, { 
      stickers: [...(task.stickers || []), sticker]
    });
  };

  const clearStickersFromTask = (taskId) => {
    updateTask(taskId, { stickers: [] });
  };

  const removeStickerFromTask = (taskId, stickerId) => {
    const task = tasks.find(t => t.id === taskId);
    updateTask(taskId, { 
      stickers: task.stickers.filter(sticker => sticker.id !== stickerId)
    });
  };

  const addNewTask = () => {
    addTask({
      text: '',
      completed: false,
      day: currentDay,
      color: getRandomColor(),
      stickers: []
    });
  };

  const goToPreviousDay = () => {
    setCurrentDayIndex((prev) => (prev - 1 + days.length) % days.length);
  };

  const goToNextDay = () => {
    setCurrentDayIndex((prev) => (prev + 1) % days.length);
  };

  return (
    <div className={styles.corkBoard}>
      <div className={styles.headerControls}>
        <Link to="/" className={styles.homeButton}>
          🏠 Home
        </Link>
        <Link to="/profile" className={styles.profileButton}>
          👤 Profile
        </Link>
      </div>
      <div className={styles.dayNavigation}>
        <button className={styles.navButton} onClick={goToPreviousDay}>
          ←
        </button>
        <DayOfWeek currentDay={currentDay} />
        <button className={styles.navButton} onClick={goToNextDay}>
          →
        </button>
      </div>
      <div className={styles.taskGrid}>
        {currentDayTasks.map(task => (
          <TaskNote
            key={task.id}
            task={task}
            onToggleComplete={() => toggleTaskCompletion(task.id)}
            onUpdateText={(newText) => updateTaskText(task.id, newText)}
            onAddSticker={(sticker) => addStickerToTask(task.id, sticker)}
            onClearStickers={() => clearStickersFromTask(task.id)}
            onRemoveSticker={(stickerId) => removeStickerFromTask(task.id, stickerId)}
            onDeleteTask={() => deleteTask(task.id)}
          />
        ))}
      </div>
      <div className={styles.addTaskSection}>
        <button 
          className={styles.addButton}
          onClick={addNewTask}
        >
          Add Task for {currentDay}
        </button>
      </div>
      <div 
        className={styles.trashArea}
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.classList.add(styles.trashActive);
        }}
        onDragLeave={(e) => {
          e.currentTarget.classList.remove(styles.trashActive);
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.currentTarget.classList.remove(styles.trashActive);
          try {
            const data = JSON.parse(e.dataTransfer.getData('application/json'));
            if (data.type === 'sticker') {
              removeStickerFromTask(data.taskId, data.stickerId);
            } else if (data.type === 'task') {
              deleteTask(data.taskId);
            }
          } catch (error) {
            console.error('Invalid drag data:', error);
          }
        }}
      >
        <div className={styles.trashIcon}>🗑️</div>
        <div className={styles.trashLabel}>Drop here to delete</div>
      </div>
      <div className={styles.bottomPanel}>
        <StickerSheet />
      </div>
    </div>
  );
};

export default TaskBoard;