import { useQuery } from "@tanstack/react-query";
import { getComments } from "../api/commentApi";

export const useComments = (postId: string) => {
  return useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await getComments(postId);
      return res.data;
    },
    enabled: !!postId,
  });
};