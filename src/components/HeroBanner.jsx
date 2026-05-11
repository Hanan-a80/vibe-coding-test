import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import styles from './HeroBanner.module.css';

const HeroBanner = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.badge}>
          <Calendar size={16} />
          <span>May - August 2026</span>
        </div>
        <h1 className={styles.title}>Welcome to Jeddah Season Dashboard</h1>
        <p className={styles.subtitle}>
          Manage events, visitors, and tickets in one place. Experience the magic of Jeddah's premier festival season with real-time analytics and insights.
        </p>
        <div className={styles.actions}>
          <button className={styles.primaryBtn}>
            Explore Events <ArrowRight size={18} />
          </button>
          <button className={styles.secondaryBtn}>View Reports</button>
        </div>
      </div>
      <div className={styles.visual}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
        <div className={styles.blob3}></div>
      </div>
    </section>
  );
};

export default HeroBanner;
