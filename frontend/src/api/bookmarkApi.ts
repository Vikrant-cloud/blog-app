import api from "./axios";

export const toggleBookmark = (id: string) =>
  api.post(`/bookmarks/${id}`);

export const getBookmarks = () =>
  api.get("/bookmarks");