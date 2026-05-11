import React from 'react';
import { TrendingUp, BarChart2 } from 'lucide-react';
import styles from './Analytics.module.css';

const Analytics = () => {
  const visitorData = [
    { day: 'Mon', count: 40 },
    { day: 'Tue', count: 65 },
    { day: 'Wed', count: 50 },
    { day: 'Thu', count: 85 },
    { day: 'Fri', count: 120 },
    { day: 'Sat', count: 150 },
    { day: 'Sun', count: 130 },
  ];

  const zones = [
    { name: 'City Walk', sales: 85, color: '#1f6593' },
    { name: 'Pier Zone', sales: 65, color: '#5eb090' },
    { name: 'Corniche', sales: 45, color: '#9ece47' },
  ];

  return (
    <section className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>Visitor Traffic</h3>
          <div className={styles.trend}>
            <TrendingUp size={16} />
            <span>+12.5%</span>
          </div>
        </div>
        
        <div className={styles.chart}>
          {visitorData.map((data, index) => (
            <div key={index} className={styles.barWrapper}>
              <div 
                className={styles.bar} 
                style={{ height: `${data.count}px` }}
              >
                <span className={styles.tooltip}>{data.count}k</span>
              </div>
              <span className={styles.day}>{data.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.title}>Popular Zones</h3>
        <div className={styles.zoneList}>
          {zones.map((zone, index) => (
            <div key={index} className={styles.zoneItem}>
              <div className={styles.zoneInfo}>
                <span className={styles.zoneName}>{zone.name}</span>
                <span className={styles.zoneSales}>{zone.sales}%</span>
              </div>
              <div className={styles.progressBase}>
                <div 
                  className={styles.progressFill} 
                  style={{ width: `${zone.sales}%`, backgroundColor: zone.color }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Analytics;
