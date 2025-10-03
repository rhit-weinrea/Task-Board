import React, { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Task 1', completed: false, day: 'Monday', color: '#fff59d', stickers: [], createdDate: '2025-09-30' },
    { id: 2, text: 'Task 2', completed: false, day: 'Monday', color: '#fff176', stickers: [], createdDate: '2025-09-30' },
    { id: 3, text: 'Task 3', completed: true, day: 'Tuesday', color: '#ffeb3b', stickers: [{ color: '#FF6B6B', name: 'Red', id: 1, x: 70, y: 20 }], createdDate: '2025-09-29' },
    { id: 4, text: 'Task 4', completed: false, day: 'Tuesday', color: '#ffe082', stickers: [], createdDate: '2025-09-29' },
    { id: 5, text: 'Task 5', completed: true, day: 'Wednesday', color: '#fff59d', stickers: [{ color: '#4ECDC4', name: 'Blue', id: 2, x: 15, y: 60 }], createdDate: '2025-09-28' },
    { id: 6, text: 'Task 6', completed: false, day: 'Wednesday', color: '#fff176', stickers: [], createdDate: '2025-09-28' },
    { id: 7, text: 'Task 7', completed: false, day: 'Thursday', color: '#ffeb3b', stickers: [], createdDate: '2025-09-27' },
    { id: 8, text: 'Task 8', completed: false, day: 'Thursday', color: '#ffe082', stickers: [], createdDate: '2025-09-26' },
  ]);

  const [completedTasks, setCompletedTasks] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Function to calculate days overdue
  const calculateDaysOverdue = (taskDate, taskDay) => {
    const taskDateObj = new Date(taskDate);
    const currentDateObj = new Date(currentDate);
    const dayOfWeek = days.indexOf(taskDay);
    
    // Calculate the target completion date (the actual day the task was for)
    const targetDate = new Date(taskDateObj);
    const currentDayOfWeek = targetDate.getDay();
    const targetDayOfWeek = dayOfWeek === -1 ? 0 : (dayOfWeek + 1) % 7; // Convert to JS day format
    
    // Adjust to the target day of the week
    const dayDifference = targetDayOfWeek - currentDayOfWeek;
    targetDate.setDate(targetDate.getDate() + dayDifference);
    
    // If the target date was in the past, it's overdue
    const timeDifference = currentDateObj.getTime() - targetDate.getTime();
    const daysDifference = Math.floor(timeDifference / (1000 * 3600 * 24));
    
    return daysDifference > 0 ? daysDifference : 0;
  };

  // Function to get the next day in the sequence
  const getNextDay = (currentDay) => {
    const currentIndex = days.indexOf(currentDay);
    return days[(currentIndex + 1) % days.length];
  };

  // Function to check if a task has any stickers (including completion stickers)
  const hasStickers = (task) => {
    return task.completed || (task.stickers && task.stickers.length > 0);
  };

  // Process tasks at the end of each day
  const processDayEndTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    const currentDayName = days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1]; // Adjust for Monday = 0
    
    // Find tasks that were due today and have stickers (completed tasks)
    const completedToday = tasks.filter(task => 
      task.day === currentDayName && hasStickers(task)
    );
    
    // Move completed tasks to completed list
    if (completedToday.length > 0) {
      setCompletedTasks(prev => [
        ...prev,
        ...completedToday.map(task => ({
          ...task,
          completedDate: today
        }))
      ]);
    }

    // Find incomplete tasks from previous days that need to be moved forward
    const tasksToMoveForward = tasks.filter(task => {
      if (hasStickers(task)) return false; // Don't move completed tasks
      
      const taskDayIndex = days.indexOf(task.day);
      const currentDayIndex = days.indexOf(currentDayName);
      
      // Check if task is from a previous day (considering week wraparound)
      if (currentDayIndex >= taskDayIndex) {
        return currentDayIndex > taskDayIndex;
      } else {
        // Week wraparound case (e.g., Sunday to Monday)
        return true;
      }
    });

    // Update tasks: remove completed ones and move overdue ones to next day
    setTasks(prev => prev.map(task => {
      // Remove completed tasks
      if (task.day === currentDayName && hasStickers(task)) {
        return null;
      }
      
      // Move overdue incomplete tasks to the next day
      if (tasksToMoveForward.some(t => t.id === task.id)) {
        return {
          ...task,
          day: getNextDay(task.day),
          daysOverdue: 0, // Reset overdue counter since it's moved to new day
          movedFromDay: task.day // Track original day for reference
        };
      }
      
      // Update overdue status for tasks staying in place
      return {
        ...task,
        daysOverdue: calculateDaysOverdue(task.createdDate, task.day)
      };
    }).filter(Boolean)); // Remove null entries (completed tasks)
  };

  // Check for day transitions
  useEffect(() => {
    const checkDayTransition = () => {
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      
      if (today !== currentDate) {
        processDayEndTasks();
        setCurrentDate(today);
      }
    };

    // Calculate time until midnight for initial timeout
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0); // Set to next midnight
    const timeUntilMidnight = midnight.getTime() - now.getTime();

    // Set initial timeout for midnight
    const midnightTimeout = setTimeout(() => {
      checkDayTransition();
      
      // After hitting midnight once, set up daily interval
      const dailyInterval = setInterval(checkDayTransition, 24 * 60 * 60 * 1000); // Check every 24 hours
      
      return () => clearInterval(dailyInterval);
    }, timeUntilMidnight);

    // Also check every minute as backup (in case of system sleep, etc.)
    const backupInterval = setInterval(checkDayTransition, 60000);
    
    // Check on mount
    checkDayTransition();
    
    return () => {
      clearTimeout(midnightTimeout);
      clearInterval(backupInterval);
    };
  }, [currentDate, tasks]);

  // Task management functions
  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now(),
      createdDate: currentDate,
      daysOverdue: 0
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const clearCompletedTasks = () => {
    setCompletedTasks([]);
  };

  // Manual function to trigger day transition (for testing)
  const triggerDayTransition = () => {
    processDayEndTasks();
  };

  const value = {
    tasks,
    completedTasks,
    addTask,
    updateTask,
    deleteTask,
    processDayEndTasks,
    triggerDayTransition,
    clearCompletedTasks,
    hasStickers,
    days
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};