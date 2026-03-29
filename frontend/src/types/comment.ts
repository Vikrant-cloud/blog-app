import type User from "./user";

export interface CommentType {
  _id: string;
  text: string;
  userId: User;
  postId: string;
  parentComment?: string | null;
  depth: number;
  replies?: CommentType[];
}