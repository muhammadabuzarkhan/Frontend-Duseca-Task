import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../axios";

// -------- API calls ----------

// Get all posts
const fetchPosts = async () => {
  const res = await axiosInstance.get("/api/posts");
  return res.data.data; // ✅ unwrap the data field
};

// Get single post
const fetchPostById = async (id) => {
  const res = await axiosInstance.get(`/api/posts/${id}`);
  return res.data.data; // ✅ unwrap
};

// Delete post
const deletePostById = async (id) => {
  const res = await axiosInstance.delete(`/api/posts/${id}`);
  return res.data.data; // ✅ unwrap
};

// Update post
const updatePostById = async ({ id, updatedPost }) => {
  const res = await axiosInstance.put(`/api/posts/${id}`, updatedPost);
  return res.data.data; // ✅ unwrap
};

// Comments
const fetchComments = async (id) => {
  const res = await axiosInstance.get(`/api/posts/${id}/comments/all`);
  return res.data.data; // ✅ unwrap
};

const addComment = async ({ id, comment }) => {
  const res = await axiosInstance.post(`/api/posts/${id}/comments`, comment);
  return res.data.data; // ✅ unwrap
};

// -------- React Query hooks ----------

// Get all posts
export const usePosts = () => {
  return useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });
};

// Get single post
export const usePost = (id) => {
  return useQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPostById(id),
    enabled: !!id,
  });
};

// Delete post
export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePostById,
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"]);
    },
  });
};

// Update post
export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updatePostById,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["posts"]);
      queryClient.invalidateQueries(["post", data._id]);
    },
  });
};

// Get comments for a post
export const useComments = (id) => {
  return useQuery({
    queryKey: ["comments", id],
    queryFn: () => fetchComments(id),
    enabled: !!id,
  });
};

// Add comment to a post
export const useAddComment = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (comment) => addComment({ id, comment }),
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", id]);
      queryClient.invalidateQueries(["post", id]); // refresh commentCount
    },
  });
};
