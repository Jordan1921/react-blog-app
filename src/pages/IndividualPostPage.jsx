import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CommentForm from "../components/CommentForm";

function IndividualPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [comments, setComments] = useState([]);
  const [likes, setLikes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!postRes.ok) throw new Error("Post not found");
        const postData = await postRes.json();
        setPost(postData);

        const authorRes = await fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        );
        const authorData = await authorRes.json();
        setAuthor(authorData);

        const commentsRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}/comments`
        );
        const commentsData = await commentsRes.json();
        setComments(commentsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const handleLike = () => setLikes((l) => l + 1);

  const addComment = async (comment) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(comment),
        }
      );
      const data = await res.json();
      setComments((prev) => [...prev, data]);
    } catch {
      alert("Error posting comment");
    }
  };

  if (loading) return <p>Loading post...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      {author && (
        <p>
          <b>Author:</b> {author.name} | <b>Email:</b> {author.email}
        </p>
      )}

      <button className="like-btn" onClick={handleLike}>
        ❤️ {likes} {likes === 1 ? "Like" : "Likes"}
      </button>

      <h3>Comments</h3>
      {comments.length === 0 ? (
        <p>No comments yet — be the first!</p>
      ) : (
        comments.map((c) => (
          <p key={c.id}>
            <b>{c.name}</b>: {c.body}
          </p>
        ))
      )}
      <CommentForm onAddComment={addComment} />
    </div>
  );
}

export default IndividualPostPage;
