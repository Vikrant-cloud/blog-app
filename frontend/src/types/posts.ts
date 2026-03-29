import type User from "./user";

export interface Post {
  _id: string;
  title: string;
  content: string;
  image?: string;
  author: User;
  likes: string[];
  comments: Comment[];
  tags?: string[];
  createdAt: string;
}

export interface Comment {
  _id: string;
  content: string;
  author: User;
  createdAt: string;
}