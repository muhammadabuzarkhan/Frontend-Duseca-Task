// src/components/AddPostForm.jsx
import React, { useState } from "react";
import { useAddPost } from "../../api/hooks/useAddPost";
import styles from "./AddPostForm.module.css";

const AddPostForm = () => {
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
  });

  const { mutate, isLoading } = useAddPost();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        alert("Post created successfully!");
        setForm({ title: "", content: "", author: "" });
      },
      onError: (err) => {
        alert("Error creating post: " + err.message);
      },
    });
  };

  return (
    <div className={styles.container}>
      <h2>Add New Post</h2>
      <p className={styles.subtitle}>
        Fill out the form below to publish a new blog post.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter post title"
          required
        />

        <label>Content</label>
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your blog post here..."
          required
        />

        <label>Author</label>
        <input
          type="text"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Enter author's name"
          required
        />

        <button type="submit" disabled={isLoading} className={styles.sbmBtn}>
          {isLoading ? "Submitting..." : "Submit Post"}
        </button>
      </form>
    </div>
  );
};

export default AddPostForm;
