import { useComments } from "../../hooks/useComments";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addComment } from "../../api/commentApi";
import Comment from "./Comment";
import CommentInput from "./CommentInput";

export default function CommentSection({ postId }: any) {
  const { data } = useComments(postId);
  const qc:any = useQueryClient();

  const mutation = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      qc.invalidateQueries(["comments", postId]);
    },
  });

  return (
    <div className="mt-6">
      <h3 className="font-bold">Comments</h3>

      <CommentInput
        onSubmit={(text: string) =>
          mutation.mutate({ text, postId })
        }
      />

      {data?.map((c: any) => (
        <Comment
          key={c._id}
          comment={c}
          onReply={(parentId: string, text: string) =>
            mutation.mutate({
              text,
              postId,
              parentCommentId: parentId,
            })
          }
        />
      ))}
    </div>
  );
}