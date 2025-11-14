import React, { useState } from "react";
import "./BlogPost.css";

/**
 * Blog post component
 * Displays title, author, content, comments, and like toggle
 */
function BlogPost() {
  const post = {
    title: "The Art of Consistency",
    author: "Jordan Wise-Smith",
    date: "October 30, 2025",
    content:
      "Consistency is the bridge between goals and success. This blog discusses how small actions, done daily, create massive results over time.",
  };

  // track like state
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  // handle like toggle
  function handleLike() {
    if (liked) {
      setLiked(false);
      setLikes(likes - 1);
    } else {
      setLiked(true);
      setLikes(likes + 1);
    }
  }

  // comments
  const [comments, setComments] = useState([
    "Great reminder to stay disciplined!",
    "Love this message about daily habits.",
  ]);
  const [newComment, setNewComment] = useState("");

  // add comment
  function handleSubmit(e) {
    e.preventDefault();
    if (newComment.trim()) {
      setComments([...comments, newComment]);
      setNewComment("");
    }
  }

  return (
    <div className="blog-container">
      <h2>{post.title}</h2>
      <p className="meta">
        By {post.author} — {post.date}
      </p>
      <p className="content">{post.content}</p>

      <div className="like-section">
        <button onClick={handleLike} className="like-btn">
          {liked ? "Unlike 👍" : "Like 👍"} {likes}
        </button>
      </div>

      <div className="comments">
        <h3>Comments</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={newComment}
            placeholder="Add a comment"
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>

        <ul>
          {comments.map((c, index) => (
            <li key={index}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default BlogPost;
