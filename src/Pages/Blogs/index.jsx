// src/pages/Posts/index.jsx
import React from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import AllPosts from "../../Components/Post/All Post/AllPost";
import styles from "../style.module.css";

const AllPost = () => {
  return (
    <div className={styles.page}>
      {/* <Sidebar /> */}
      <main className={styles.content}>
        <AllPosts />
      </main>
    </div>
  );
};

export default AllPost;
