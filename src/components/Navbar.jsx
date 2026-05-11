import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <button className={styles.menuBtn}>
          <Menu size={24} />
        </button>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Search events, tickets..." />
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn}>
          <Bell size={20} />
          <span className={styles.badge}></span>
        </button>
        <div className={styles.userProfile}>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Ahmed Ali</span>
            <span className={styles.userRole}>Event Manager</span>
          </div>
          <div className={styles.avatar}>
            <img src="https://ui-avatars.com/api/?name=Ahmed+Ali&background=1f6593&color=fff" alt="User Avatar" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
