import React from 'react';
import { Twitter, Instagram, Facebook, Mail, Phone } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.logo}>
            Jeddah<span>Season</span>
          </div>
          <p className={styles.tagline}>Experience the beauty of Jeddah through its seasons.</p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon}><Twitter size={18} /></a>
            <a href="#" className={styles.socialIcon}><Instagram size={18} /></a>
            <a href="#" className={styles.socialIcon}><Facebook size={18} /></a>
          </div>
        </div>
        
        <div className={styles.right}>
          <div className={styles.contactItem}>
            <Mail size={16} />
            <span>info@jeddahseason.sa</span>
          </div>
          <div className={styles.contactItem}>
            <Phone size={16} />
            <span>+966 800 123 4567</span>
          </div>
        </div>
      </div>
      
      <div className={styles.bottom}>
        <p>&copy; 2026 Jeddah Season Events. All rights reserved.</p>
        <p className={styles.madeWith}>Made for <span>Jeddah Season</span></p>
      </div>
    </footer>
  );
};

export default Footer;
