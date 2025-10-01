import React from "react";
import { Link } from "react-router-dom";
import { useTask } from './context/TaskContext';
import styles from './Profile.module.css';
 
export default function Profile() {
  const { completedTasks, clearCompletedTasks } = useTask();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className={styles.profilePage}>
      <div style={{ maxWidth: '800px', margin: '0 auto', color: 'white' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: 'black', fontSize: '2.5rem', marginBottom: '10px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '10px'}}>Profile Dashboard</h1>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '20px' }}>
            <Link to="/" style={{ color: '#000', fontSize: '18px', fontWeight: 'bold', textDecoration: 'none', padding: '10px 20px', background: 'rgba(255,255,255,0.64)', borderRadius: '25px' }}>
              ← Home
            </Link>
            <Link to="/task-board" style={{ color: '#000', fontSize: '18px', fontWeight: 'bold', textDecoration: 'none', padding: '10px 20px', background: 'rgba(255, 255, 255, 0.64)', borderRadius: '25px' }}>
              Task Board
            </Link>
          </div>
        </div>
        
        <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '15px', padding: '30px', backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.8rem', margin: '0' }}>Completed Tasks ({completedTasks.length})</h2>
            {completedTasks.length > 0 && (
              <button 
                onClick={clearCompletedTasks}
                style={{
                  background: '#ff4757',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Clear All
              </button>
            )}
          </div>
          
          {completedTasks.length === 0 ? (
            <p style={{ textAlign: 'center', fontSize: '1.2rem', opacity: 0.8, margin: '40px 0' }}>
              No completed tasks yet. Complete some tasks to see them here!
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
              {completedTasks.map(task => (
                <div 
                  key={task.id} 
                  style={{
                    background: task.color || '#fff59d',
                    padding: '20px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                    border: '3px solid rgba(255,255,255,0.3)',
                    transform: 'rotate(-1deg)',
                    fontFamily: 'Kalam, Comic Sans MS, cursive',
                    position: 'relative'
                  }}
                >
                  <h3 style={{ margin: '0 0 10px 0', color: '#333', fontSize: '1.2rem' }}>
                    {task.text || 'Untitled Task'}
                  </h3>
                  <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '10px' }}>
                    <strong>Day:</strong> {task.day}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '10px' }}>
                    <strong>Completed:</strong> {formatDate(task.completedDate)}
                  </div>
                  {task.stickers && task.stickers.length > 0 && (
                    <div style={{ marginTop: '10px' }}>
                      <strong style={{ color: '#333', fontSize: '0.9rem' }}>Stickers:</strong>
                      <div style={{ display: 'flex', gap: '5px', marginTop: '5px', flexWrap: 'wrap' }}>
                        {task.stickers.map(sticker => (
                          <span 
                            key={sticker.id} 
                            style={{ 
                              fontSize: '20px',
                              transform: 'rotate(-10deg)',
                              display: 'inline-block'
                            }}
                            title={sticker.name}
                          >
                            {sticker.stickerType === 'svg' ? (
                              <img 
                                src={sticker.src} 
                                alt={sticker.name}
                                style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                              />
                            ) : (
                              <span style={{ color: sticker.color }}>★</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div style={{ 
                    position: 'absolute', 
                    bottom: '10px', 
                    right: '10px', 
                    fontSize: '20px',
                    color: '#FFD700'
                  }}>
                    ✓
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}