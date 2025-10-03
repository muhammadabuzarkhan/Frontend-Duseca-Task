
// src/components/Post/AllPosts.jsx
import React, { useState } from "react";
import styles from "./AllPost.module.css";
import { FaEdit, FaTrash, FaArrowRight } from "react-icons/fa";
import { usePosts, useDeletePost, useUpdatePost } from "../../../api/hooks/usePost";
import { useNavigate } from "react-router-dom";

const AllPosts = () => {
  const { data: posts = [], isLoading, isError } = usePosts();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // delete + edit hooks
  const { mutate: deletePost } = useDeletePost();
  const { mutate: updatePost } = useUpdatePost();

  // modal state
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", title: "", content: "", author: "" });

  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <p>Failed to load posts.</p>;

  // filter by title or author
  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.author.toLowerCase().includes(search.toLowerCase())
  );

  // handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePost(id);
    }
  };

  // handle edit open
  const handleEditOpen = (post) => {
    setEditData({
      id: post._id,
      title: post.title,
      content: post.content,
      author: post.author,
    });
    setShowModal(true);
  };

  // handle edit submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    updatePost({ id: editData.id, updatedPost: editData });
    setShowModal(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>All Posts</h1>
        <button className={styles.addBtn}>+ Add New Post</button>
      </div>

      <input
        type="text"
        placeholder="Search by title or author"
        className={styles.search}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className={styles.table}>
        <thead>
          <tr>
            <th>TITLE</th>
            <th>AUTHOR</th>
            <th>DATE</th>
            <th>COMMENTS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {filteredPosts.map((post) => (
            <tr key={post._id}>
              <td>{post.title}</td>
              <td>{post.author}</td>
              <td>{new Date(post.createdAt).toLocaleDateString()}</td>
              <td>{post.commentCount}</td>
              <td className={styles.actions}>
                <FaEdit
                  className={styles.iconEdit}
                  onClick={() => handleEditOpen(post)}
                />
                <FaTrash
                  className={styles.iconDelete}
                  onClick={() => handleDelete(post._id)}
                />
                <FaArrowRight
                  className={styles.iconView}
                  onClick={() => navigate(`/posts/${post._id}`)}
                  title="View Details"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pagination}>
        <p>
          Showing {filteredPosts.length} of {posts.length} results
        </p>
        <div>
          <button>Previous</button>
          <button>Next</button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Edit Post</h2>
            <form onSubmit={handleEditSubmit} className={styles.form}>
              <label>Title</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) =>
                  setEditData((prev) => ({ ...prev, title: e.target.value }))
                }
                required
              />
              <label>Content</label>
              <textarea
                value={editData.content}
                onChange={(e) =>
                  setEditData((prev) => ({ ...prev, content: e.target.value }))
                }
                required
              />
              <label>Author</label>
              <input
                type="text"
                value={editData.author}
                onChange={(e) =>
                  setEditData((prev) => ({ ...prev, author: e.target.value }))
                }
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
