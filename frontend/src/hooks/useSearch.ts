import { useQuery } from "@tanstack/react-query";
import { searchPosts } from "../api/postApi";

export const useSearch = (query: string, page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["search", query, page, limit],
    queryFn: async () => {
      const res = await searchPosts(query, page, limit);
      return res.data.data;
    },
    enabled: !!query && query.trim().length > 0,
  });
};
