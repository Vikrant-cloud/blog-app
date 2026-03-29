import { useState } from "react";

export default function CommentInput({ onSubmit }: any) {
  const [text, setText] = useState("");

  return (
    <div className="mt-3">
      <textarea
        className="input"
        placeholder="Write comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="btn-primary mt-2"
        onClick={() => {
          onSubmit(text);
          setText("");
        }}
      >
        Post
      </button>
    </div>
  );
}