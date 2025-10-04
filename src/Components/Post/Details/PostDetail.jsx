import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePost, useComments, useAddComment } from "../../../api/hooks/usePost";
import styles from "./PostDetails.module.css";
import image from '../../../assets/blog.jpg'

const PostDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: post, isLoading: loadingPost } = usePost(id);
  const { data: comments = [], isLoading: loadingComments } = useComments(id);
  const { mutate: addComment, isLoading: adding } = useAddComment(id);

  const [comment, setComment] = useState({ text: "", commenter: "" });

  if (loadingPost) return <p>Loading post...</p>;
  if (!post) return <p>Post not found.</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.text || !comment.commenter) return;
    addComment(comment, {
      onSuccess: () => setComment({ text: "", commenter: "" }),
    });
  };

  return (
    <div className={styles.container}>
      {/* Left Column - Post */}
      <div className={styles.postContent}>
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          ← Back
        </button>


      <img src={image} alt="" />
        <h1>{post.title}</h1>
        <p className={styles.meta}>
          By <strong>{post.author}</strong> on{" "}
          {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <p className={styles.content}>{post.content}</p>
      </div>

      {/* Right Column - Comments */}
      <div className={styles.commentsSection}>
        <h3>Comments ({post.commentCount})</h3>
        {loadingComments ? (
          <p>Loading comments...</p>
        ) : comments.length > 0 ? (
          <ul className={styles.commentList}>
            {comments.map((c, i) => (
              <li key={i}>
                <p>{c.text}</p>
                <small>— {c.commenter}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p>No comments yet.</p>
        )}

        <form onSubmit={handleSubmit} className={styles.commentForm}>
          <input
            type="text"
            placeholder="Your name"
            value={comment.commenter}
            onChange={(e) =>
              setComment((prev) => ({ ...prev, commenter: e.target.value }))
            }
            required
          />
          <textarea
            placeholder="Write a comment..."
            value={comment.text}
            onChange={(e) =>
              setComment((prev) => ({ ...prev, text: e.target.value }))
            }
            required
          />
          <button type="submit" disabled={adding}>
            {adding ? "Adding..." : "Add Comment"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostDetails;
