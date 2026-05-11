import React from 'react';
import { Calendar, Users, Ticket, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import styles from './StatsCards.module.css';

const StatsCards = () => {
  const stats = [
    {
      title: 'Total Events',
      value: '48',
      growth: '+12%',
      isPositive: true,
      icon: <Calendar size={24} />,
      color: '#1f6593'
    },
    {
      title: 'Total Visitors',
      value: '125,430',
      growth: '+18%',
      isPositive: true,
      icon: <Users size={24} />,
      color: '#5eb090'
    },
    {
      title: 'Tickets Sold',
      value: '84,200',
      growth: '+24%',
      isPositive: true,
      icon: <Ticket size={24} />,
      color: '#9ece47'
    },
    {
      title: 'Revenue',
      value: '$2.4M',
      growth: '-4%',
      isPositive: false,
      icon: <DollarSign size={24} />,
      color: '#eab2bb'
    }
  ];

  return (
    <section className={styles.statsGrid}>
      {stats.map((stat, index) => (
        <div key={index} className={styles.card} style={{ '--accent-color': stat.color }}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              {stat.icon}
            </div>
            <div className={`${styles.growth} ${stat.isPositive ? styles.positive : styles.negative}`}>
              {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {stat.growth}
            </div>
          </div>
          <div className={styles.cardContent}>
            <h3 className={styles.value}>{stat.value}</h3>
            <p className={styles.title}>{stat.title}</p>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: '70%' }}></div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default StatsCards;
