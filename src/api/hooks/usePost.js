// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import axiosInstance from "../axios";

// // -------- API calls ----------

// // Get all posts
// const fetchPosts = async () => {
//   const res = await axiosInstance.get("/api/posts/list");
//   return res.data.data; // ✅ unwrap the data field
// };

// // Get single post
// const fetchPostById = async (id) => {
//   const res = await axiosInstance.get(`/api/posts/${id}`);
//   return res.data.data; // ✅ unwrap
// };

// // Delete post
// const deletePostById = async (id) => {
//   const res = await axiosInstance.delete(`/api/posts/${id}`);
//   return res.data.data; // ✅ unwrap
// };

// // Update post
// const updatePostById = async ({ id, updatedPost }) => {
//   const res = await axiosInstance.put(`/api/posts/${id}`, updatedPost);
//   return res.data.data; // ✅ unwrap
// };

// // Comments
// const fetchComments = async (id) => {
//   const res = await axiosInstance.get(`/api/posts/${id}/comments/all`);
//   return res.data.data; // ✅ unwrap
// };

// const addComment = async ({ id, comment }) => {
//   const res = await axiosInstance.post(`/api/posts/${id}/comments`, comment);
//   return res.data.data; // ✅ unwrap
// };

// // -------- React Query hooks ----------

// // Get all posts
// export const usePosts = () => {
//   return useQuery({
//     queryKey: ["posts"],
//     queryFn: fetchPosts,
//   });
// };

// // Get single post
// export const usePost = (id) => {
//   return useQuery({
//     queryKey: ["post", id],
//     queryFn: () => fetchPostById(id),
//     enabled: !!id,
//   });
// };

// // Delete post
// export const useDeletePost = () => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: deletePostById,
//     onSuccess: () => {
//       queryClient.invalidateQueries(["posts"]);
//     },
//   });
// };

// // Update post
// export const useUpdatePost = () => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: updatePostById,
//     onSuccess: (data) => {
//       queryClient.invalidateQueries(["posts"]);
//       queryClient.invalidateQueries(["post", data._id]);
//     },
//   });
// };

// // Get comments for a post
// export const useComments = (id) => {
//   return useQuery({
//     queryKey: ["comments", id],
//     queryFn: () => fetchComments(id),
//     enabled: !!id,
//   });
// };

// // Add comment to a post
// export const useAddComment = (id) => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: (comment) => addComment({ id, comment }),
//     onSuccess: () => {
//       queryClient.invalidateQueries(["comments", id]);
//       queryClient.invalidateQueries(["post", id]); // refresh commentCount
//     },
//   });
// };

// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import axiosInstance from "../axios";

// // -------- API calls ----------

// // ✅ Get all posts with pagination + search
// const fetchPosts = async (page = 1, search = "") => {
//   const res = await axiosInstance.get(
//     `/api/posts?page=${page}&limit=5&search=${search}`
//   );
//   return res.data.data; // ✅ unwrap the data field
// };

// // ✅ Get single post
// const fetchPostById = async (id) => {
//   const res = await axiosInstance.get(`/api/posts/${id}`);
//   return res.data.data;
// };

// // ✅ Delete post
// const deletePostById = async (id) => {
//   const res = await axiosInstance.delete(`/api/posts/${id}`);
//   return res.data.data;
// };

// // ✅ Update post
// const updatePostById = async ({ id, updatedPost }) => {
//   const res = await axiosInstance.put(`/api/posts/${id}`, updatedPost);
//   return res.data.data;
// };

// // ✅ Get comments for a post
// const fetchComments = async (id) => {
//   const res = await axiosInstance.get(`/api/posts/${id}/comments/all`);
//   return res.data.data;
// };

// // ✅ Add comment to a post
// const addComment = async ({ id, comment }) => {
//   const res = await axiosInstance.post(`/api/posts/${id}/comments`, comment);
//   return res.data.data;
// };

// // -------- React Query hooks ----------

// // ✅ Get all posts (with pagination + search)
// export const usePosts = (page = 1, search = "") => {
//   return useQuery({
//     queryKey: ["posts", page, search],
//     queryFn: () => fetchPosts(page, search),
//     keepPreviousData: true, // keeps UI stable between page transitions
//   });
// };

// // ✅ Get single post
// export const usePost = (id) => {
//   return useQuery({
//     queryKey: ["post", id],
//     queryFn: () => fetchPostById(id),
//     enabled: !!id,
//   });
// };

// // ✅ Delete post
// export const useDeletePost = () => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: deletePostById,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["posts"] });
//     },
//   });
// };

// // ✅ Update post
// export const useUpdatePost = () => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: updatePostById,
//     onSuccess: (data) => {
//       queryClient.invalidateQueries({ queryKey: ["posts"] });
//       queryClient.invalidateQueries({ queryKey: ["post", data._id] });
//     },
//   });
// };

// // ✅ Get comments for a post
// export const useComments = (id) => {
//   return useQuery({
//     queryKey: ["comments", id],
//     queryFn: () => fetchComments(id),
//     enabled: !!id,
//   });
// };

// // ✅ Add comment to a post
// export const useAddComment = (id) => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: (comment) => addComment({ id, comment }),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["comments", id] });
//       queryClient.invalidateQueries({ queryKey: ["post", id] }); // refresh comment count
//     },
//   });
// };

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../axios";

// -------- API calls ----------

// ✅ Get all posts with pagination + search
const fetchPosts = async (page = 1, search = "") => {
  const res = await axiosInstance.get(`/api/posts`, {
    params: { page, limit: 5, search },
  });
  return res.data.data; // expected: { posts, pagination }
};

// ✅ Get single post
const fetchPostById = async (id) => {
  const res = await axiosInstance.get(`/api/posts/${id}`);
  return res.data.data;
};

// ✅ Delete post
const deletePostById = async (id) => {
  const res = await axiosInstance.delete(`/api/posts/${id}`);
  return res.data.data;
};

// ✅ Update post
const updatePostById = async ({ id, updatedPost }) => {
  const res = await axiosInstance.put(`/api/posts/${id}`, updatedPost);
  return res.data.data;
};

// ✅ Get comments for a post
const fetchComments = async (id) => {
  const res = await axiosInstance.get(`/api/posts/${id}/comments/all`);
  return res.data.data;
};

// ✅ Add comment to a post
const addComment = async ({ id, comment }) => {
  const res = await axiosInstance.post(`/api/posts/${id}/comments`, comment);
  return res.data.data;
};

// -------- React Query hooks ----------

// ✅ Get all posts (pagination + search)
export const usePosts = (page = 1, search = "") => {
  return useQuery({
    queryKey: ["posts", page, search],
    queryFn: () => fetchPosts(page, search),
    keepPreviousData: true, // keeps UI stable while changing pages
  });
};

// ✅ Get single post
export const usePost = (id) => {
  return useQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPostById(id),
    enabled: !!id,
  });
};

// ✅ Delete post
export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePostById,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
};

// ✅ Update post
export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updatePostById,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      if (data?._id) {
        queryClient.invalidateQueries({ queryKey: ["post", data._id] });
      }
    },
  });
};

// ✅ Get comments for a post
export const useComments = (id) => {
  return useQuery({
    queryKey: ["comments", id],
    queryFn: () => fetchComments(id),
    enabled: !!id,
  });
};

// ✅ Add comment to a post
export const useAddComment = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (comment) => addComment({ id, comment }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", id] });
      queryClient.invalidateQueries({ queryKey: ["post", id] });
    },
  });
};
