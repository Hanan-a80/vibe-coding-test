import React from 'react';
import { ChevronRight } from 'lucide-react';
import EventCard from './EventCard';
import styles from './EventsSection.module.css';

const EventsSection = () => {
  const events = [
    {
      id: 1,
      name: 'City Walk Concert',
      location: 'Jeddah City Walk',
      date: 'May 24, 2026',
      category: 'Music',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Jeddah Gaming Zone',
      location: 'Jeddah Pier',
      date: 'June 05, 2026',
      category: 'Gaming',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Beach Festival',
      location: 'South Obhur',
      date: 'July 12, 2026',
      category: 'Leisure',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 4,
      name: 'Formula Race Experience',
      location: 'Corniche Circuit',
      date: 'August 18, 2026',
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1541890289-b86df5bafd81?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 className={styles.title}>Upcoming Events</h2>
          <p className={styles.subtitle}>Check out the most anticipated events this season</p>
        </div>
        <button className={styles.viewAllBtn}>
          View All <ChevronRight size={18} />
        </button>
      </div>
      
      <div className={styles.grid}>
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
};

export default EventsSection;
