import React, { useState } from "react";
import styles from "./AllPost.module.css";
import { FaEdit, FaTrash, FaArrowRight } from "react-icons/fa";
import { usePosts, useDeletePost, useUpdatePost } from "../../../api/hooks/usePost";
import { useNavigate } from "react-router-dom";

const AllPosts = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const { data, isLoading, isError } = usePosts(page, search);
  const { mutate: deletePost } = useDeletePost();
  const { mutate: updatePost } = useUpdatePost();

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", title: "", content: "", author: "" });

  // ✅ Extract data safely
  const { posts = [], totalPages = 1 } = data || {};

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) deletePost(id);
  };

  const handleEditOpen = (post) => {
    setEditData({
      id: post._id,
      title: post.title,
      content: post.content,
      author: post.author,
    });
    setShowModal(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updatePost({ id: editData.id, updatedPost: editData });
    setShowModal(false);
  };

  const handleNext = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  return (
    <div className={styles.container}>
      {/* ✅ Loader Overlay (non-blocking) */}
      {isLoading && (
        <div className={styles.loaderOverlay}>
          <div className={styles.loader}></div>
        </div>
      )}

      <div className={styles.header}>
        <h1>All Posts</h1>
        <button className={styles.addBtn} onClick={() => navigate("/post")}>
          + Add New Post
        </button>
      </div>

      <input
        type="text"
        placeholder="Search by title or author"
        className={styles.search}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {isError ? (
        <p className={styles.error}>Failed to load posts.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>TITLE</th>
              <th>AUTHOR</th>
              <th>DATE</th>
              <th>Comments</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {posts.length > 0 ? (
              posts.map((post) => (
                <tr key={post._id}>
                  <td>{post.title}</td>
                  <td>{post.author}</td>
                  <td>{new Date(post.createdAt).toLocaleDateString()}</td>
                  <td>{post.commentCount}</td>

                  
                  <td className={styles.actions}>
                    <FaEdit className={styles.iconEdit} onClick={() => handleEditOpen(post)} />
                    <FaTrash className={styles.iconDelete} onClick={() => handleDelete(post._id)} />
                    <FaArrowRight
                      className={styles.iconView}
                      onClick={() => navigate(`/posts/${post._id}`)}
                      title="View Details"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No posts found.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* ✅ Pagination */}
      <div className={styles.pagination}>
        <button disabled={page <= 1} onClick={handlePrev}>
          ⬅ Prev
        </button>

        {[...Array(totalPages)].map((_, index) => {
          const pageNumber = index + 1;
          return (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              className={`${styles.pageBtn} ${page === pageNumber ? styles.activePage : ""}`}
            >
              {pageNumber}
            </button>
          );
        })}

        <button disabled={page >= totalPages} onClick={handleNext}>
          Next ➡
        </button>
      </div>

      {/* ✅ Modal for Edit */}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Edit Post</h2>
            <form onSubmit={handleEditSubmit} className={styles.form}>
              <label>Title</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData((prev) => ({ ...prev, title: e.target.value }))}
                required
              />
              <label>Content</label>
              <textarea
                value={editData.content}
                onChange={(e) => setEditData((prev) => ({ ...prev, content: e.target.value }))}
                required
              />
              <label>Author</label>
              <input
                type="text"
                value={editData.author}
                onChange={(e) => setEditData((prev) => ({ ...prev, author: e.target.value }))}
                required
              />
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPosts;
