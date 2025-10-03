import { useMutation } from "@tanstack/react-query";
import axiosInstance from "../axios";

const addPost = async (newPost) => {
  const res = await axiosInstance.post("/api/posts", newPost);
  return res.data;
};

export const useAddPost = () => {
  return useMutation({
    mutationFn: addPost,
  });
};
