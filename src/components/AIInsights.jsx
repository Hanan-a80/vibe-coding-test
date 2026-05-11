import React from 'react';
import { Sparkles, Zap, ArrowRight, Lightbulb } from 'lucide-react';
import styles from './AIInsights.module.css';

const AIInsights = () => {
  const insights = [
    {
      icon: <Zap size={18} />,
      title: 'Most Popular Event',
      desc: 'City Walk Concert has 2.4k new interests in the last 24h.',
      color: '#1f6593'
    },
    {
      icon: <Lightbulb size={18} />,
      title: 'Expected Traffic',
      desc: 'High visitor surge expected for Beach Festival this weekend.',
      color: '#5eb090'
    }
  ];

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <Sparkles size={20} className={styles.aiIcon} />
          <h3 className={styles.title}>AI Insights</h3>
        </div>
        <span className={styles.status}>Live</span>
      </div>

      <div className={styles.insightList}>
        {insights.map((insight, index) => (
          <div key={index} className={styles.insightCard}>
            <div className={styles.insightHeader}>
              <div className={styles.iconWrapper} style={{ color: insight.color }}>
                {insight.icon}
              </div>
              <h4 className={styles.insightTitle}>{insight.title}</h4>
            </div>
            <p className={styles.insightDesc}>{insight.desc}</p>
          </div>
        ))}
      </div>

      <div className={styles.actionCard}>
        <p className={styles.actionText}>Recommended Action: Increase security staff for Beach Festival.</p>
        <button className={styles.actionBtn}>
          Take Action <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default AIInsights;
