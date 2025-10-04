// src/pages/PostPage.jsx
import React from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import styles from "../style.module.css";
import Analytics from "../../Components/Analytics/Analytics";

const AnalyticsPage = () => {
  return (
    <div className={styles.page}>
      {/* <Sidebar /> */}
      <main className={styles.content}>
        <Analytics />
      </main>
    </div>
  );
};

export default AnalyticsPage;
