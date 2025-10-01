import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.module.css';
import App from './App';
import Profile from './Profile';
import TaskBoard from './components/task-board/task-board';
import { TaskProvider } from './context/TaskContext';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <TaskProvider>
      <BrowserRouter>
        <div className="App">
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/task-board" element={<TaskBoard />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TaskProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
