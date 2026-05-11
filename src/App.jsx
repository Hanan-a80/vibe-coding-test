import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.appContainer}>
      <Sidebar />
      <div className={styles.mainContent}>
        <Navbar />
        <main className={styles.dashboardWrapper}>
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
