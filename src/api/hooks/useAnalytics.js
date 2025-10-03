import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../axios";

// Top authors
const fetchTopAuthors = async () => {
  const res = await axiosInstance.get("/api/authors");
  return res.data.data; // ✅ unwrap the actual authors array
};

// Most commented posts
const fetchMostCommented = async () => {
  const res = await axiosInstance.get("/api/top-commented");
  return res.data.data; // ✅ unwrap the posts array
};

// Get posts per day
const fetchPostsPerDay = async () => {
  const res = await axiosInstance.get("/api/posts-per-day");
  return res.data.data; // ✅ unwrap daily stats
};

// Get comment count for a post
const fetchCommentCount = async (id) => {
  const res = await axiosInstance.get(`/api/posts/${id}/comment-count`);
  return res.data.data; // ✅ unwrap { postId, commentCount }
};

// -------- React Query hooks ----------

export const useTopAuthors = () => {
  return useQuery({
    queryKey: ["top-authors"],
    queryFn: fetchTopAuthors,
  });
};

export const useMostCommented = () => {
  return useQuery({
    queryKey: ["most-commented"],
    queryFn: fetchMostCommented,
  });
};

export const usePostsPerDay = () => {
  return useQuery({
    queryKey: ["posts-per-day"],
    queryFn: fetchPostsPerDay,
  });
};

export const useCommentCount = (id) => {
  return useQuery({
    queryKey: ["comment-count", id],
    queryFn: () => fetchCommentCount(id),
    enabled: !!id, // ✅ only run when id exists
  });
};
