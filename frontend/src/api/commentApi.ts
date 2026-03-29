import api from "./axios";

export const getComments = (postId: string) =>
  api.get(`/comments/${postId}`);

export const addComment = (data: { postId: string; text: string; parentCommentId?: string }) =>
  api.post("/comments", data);

export const deleteComment = (id: string) => 
  api.delete(`/comments/${id}`);