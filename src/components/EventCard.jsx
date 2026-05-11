import React from 'react';
import { MapPin, Calendar, Heart, Share2 } from 'lucide-react';
import styles from './EventCard.module.css';

const EventCard = ({ event }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={event.image} alt={event.name} className={styles.image} />
        <div className={styles.categoryBadge}>{event.category}</div>
        <button className={styles.favoriteBtn}>
          <Heart size={18} />
        </button>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.name}>{event.name}</h3>
        
        <div className={styles.details}>
          <div className={styles.detailItem}>
            <MapPin size={16} />
            <span>{event.location}</span>
          </div>
          <div className={styles.detailItem}>
            <Calendar size={16} />
            <span>{event.date}</span>
          </div>
        </div>
        
        <div className={styles.actions}>
          <button className={styles.interestedBtn}>Interested</button>
          <button className={styles.bookBtn}>Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
