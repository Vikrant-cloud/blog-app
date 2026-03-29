import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../api/postApi";

export const usePosts = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["posts", page, limit],
    queryFn: async () => {
      const res = await getPosts(page, limit);
      return res.data.data;
    },
  });
};