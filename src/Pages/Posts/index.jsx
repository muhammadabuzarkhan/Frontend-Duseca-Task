// src/pages/PostPage.jsx
import React from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import AddPostForm from "../../Components/Post/AddPostForm";
import styles from "./style.module.css";

const PostPage = () => {
  return (
    <div className={styles.page}>
      {/* <Sidebar /> */}
      <main className={styles.content}>
        <AddPostForm />
      </main>
    </div>
  );
};

export default PostPage;
