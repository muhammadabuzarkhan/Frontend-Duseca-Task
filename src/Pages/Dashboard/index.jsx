// src/pages/PostPage.jsx
import React from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import styles from "../style.module.css";
import Dashboard from "../../Components/Dashboard/Dashboard";

const DashboardPage = () => {
  return (
    <div className={styles.page}>
      {/* <Sidebar /> */}
      <main className={styles.content}>
        <Dashboard/>
      </main>
    </div>
  );
};

export default DashboardPage;
