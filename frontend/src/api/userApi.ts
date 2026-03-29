import api from "./axios";

export const updateProfile = (data: { name?: string; bio?: string; email?: string }) =>
  api.put("/users/profile", data);

export const updatePassword = (data: { currentPassword: string; newPassword: string }) =>
  api.put("/users/password", data);

export const getUserProfile = (userId: string) =>
  api.get(`/users/${userId}`);
