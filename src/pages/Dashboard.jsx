import React from 'react';
import HeroBanner from '../components/HeroBanner';
import StatsCards from '../components/StatsCards';
import EventsSection from '../components/EventsSection';
import Analytics from '../components/Analytics';
import AIInsights from '../components/AIInsights';
import Footer from '../components/Footer';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
      <HeroBanner />
      <StatsCards />
      
      <div className={styles.middleSection}>
        <div className={styles.leftCol}>
          <EventsSection />
        </div>
        <div className={styles.rightCol}>
          <Analytics />
          <AIInsights />
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
