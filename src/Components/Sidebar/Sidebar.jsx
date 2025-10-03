// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { FaUserCircle, FaEnvelope } from "react-icons/fa"; // ✅ new icons
import styles from "./Sidebar.module.css";

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.logo}>Bloggr</h2>

      <nav className={styles.nav}>
        <NavLink 
          to="/" 
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          🏠 Dashboard
        </NavLink>

        <NavLink 
          to="/post" 
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          ➕ Add Post
        </NavLink>

        <NavLink 
          to="/allpost" 
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          📄 Posts
        </NavLink>

        <NavLink 
          to="/analytics" 
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          📊 Analytics
        </NavLink>
      </nav>

      <div className={styles.footer}>
        <div className={styles.profile}>
          <div>
            <p className={styles.userName}>
              <FaUserCircle className={styles.icon} /> John Doe
            </p>
            <small className={styles.userEmail}>
              <FaEnvelope className={styles.icon} /> johndoe@example.com
            </small>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
