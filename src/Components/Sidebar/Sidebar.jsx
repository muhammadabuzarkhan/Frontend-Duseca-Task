// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  FilePlus,
  FileText,
  BarChart3,
  User,
  Mail,
} from "lucide-react"; // ✅ modern, clean icons
import styles from "./Sidebar.module.css";

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.logo}>Bloggr</h2>

      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""}`
          }
        >
          <Home className={styles.icon} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/post"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""}`
          }
        >
          <FilePlus className={styles.icon} />
          <span>Add Post</span>
        </NavLink>

        <NavLink
          to="/allpost"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""}`
          }
        >
          <FileText className={styles.icon} />
          <span>Posts</span>
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ""}`
          }
        >
          <BarChart3 className={styles.icon} />
          <span>Analytics</span>
        </NavLink>
      </nav>

      <div className={styles.footer}>
        <div className={styles.profile}>
          <User className={styles.profileIcon} />
          <div>
            <p className={styles.userName}>John Doe</p>
            <small className={styles.userEmail}>
              <Mail className={styles.mailIcon} /> johndoe@example.com
            </small>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
