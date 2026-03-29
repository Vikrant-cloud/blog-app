import api from "./axios";

export const getPosts = (page = 1, limit = 10) => 
  api.get(`/posts?page=${page}&limit=${limit}`);
export const getPost = (id: string) => api.get(`/posts/${id}`);
export const searchPosts = (query: string, page = 1, limit = 10) => 
  api.get(`/posts/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`);
export const createPost = (data: FormData) => api.post("/posts", data, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});
export const likePost = (id: string) => api.put(`/posts/like/${id}`);
export const bookmarkPost = (id: string) => api.post(`/bookmarks/${id}`);
export const deletePost = (id: string) => api.delete(`/posts/${id}`);
export const updatePost = (id: string, data: FormData) => api.put(`/posts/${id}`, data, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});