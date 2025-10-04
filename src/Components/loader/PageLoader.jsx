// src/components/PageLoader.jsx
import React from "react";
import styles from "./PageLoader.module.css";

const PageLoader = () => {
  return (
    <div className={styles.loaderOverlay}>
      <div className={styles.loader}></div>
    </div>
  );
};

export default PageLoader;
