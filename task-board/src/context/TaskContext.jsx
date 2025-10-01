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

  // Function to check if a task has any stickers (including completion stickers)
  const hasStickers = (task) => {
    return task.completed || (task.stickers && task.stickers.length > 0);
  };

  // Process tasks at the end of each day
  const processDayEndTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    const currentDayName = days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1]; // Adjust for Monday = 0
    
    // Find tasks that were due today and have stickers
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
      
      // Remove completed tasks from active tasks
      setTasks(prev => prev.filter(task => 
        !(task.day === currentDayName && hasStickers(task))
      ));
    }
    
    // Update overdue status for remaining tasks
    setTasks(prev => prev.map(task => ({
      ...task,
      daysOverdue: calculateDaysOverdue(task.createdDate, task.day)
    })));
  };

  // Check for day transitions
  useEffect(() => {
    const checkDayTransition = () => {
      const today = new Date().toISOString().split('T')[0];
      if (today !== currentDate) {
        processDayEndTasks();
        setCurrentDate(today);
      }
    };

    // Check every minute for day change
    const interval = setInterval(checkDayTransition, 60000);
    
    // Also check on mount
    checkDayTransition();
    
    return () => clearInterval(interval);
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

  const value = {
    tasks,
    completedTasks,
    addTask,
    updateTask,
    deleteTask,
    processDayEndTasks,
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