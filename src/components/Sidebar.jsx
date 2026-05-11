import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Ticket, 
  DollarSign, 
  Sparkles, 
  Settings,
  X
} from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', active: true },
    { icon: <Calendar size={20} />, label: 'Events' },
    { icon: <Users size={20} />, label: 'Visitors' },
    { icon: <Ticket size={20} />, label: 'Tickets' },
    { icon: <DollarSign size={20} />, label: 'Revenue' },
    { icon: <Sparkles size={20} />, label: 'AI Insights' },
    { icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoSection}>
        <div className={styles.logoIcon}>J</div>
        <h1 className={styles.logoText}>Jeddah<span>Season</span></h1>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {menuItems.map((item, index) => (
            <li key={index} className={`${styles.navItem} ${item.active ? styles.active : ''}`}>
              <a href="#" className={styles.navLink}>
                <span className={styles.icon}>{item.icon}</span>
                <span className={styles.label}>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.upgradeCard}>
          <p>Get more features</p>
          <button className={styles.upgradeBtn}>Upgrade Now</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
