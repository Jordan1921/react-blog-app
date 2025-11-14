import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [likes, setLikes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load posts");
        return res.json();
      })
      .then((data) => setPosts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleLike = (id) =>
    setLikes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>All Blog Posts</h2>
      {posts.map((p) => (
        <div key={p.id} style={{ marginBottom: "25px" }}>
          <Link to={`/post/${p.id}`}>
            <h3>{p.title}</h3>
          </Link>
          <p>By Author #{p.userId}</p>
          <button className="like-btn" onClick={() => handleLike(p.id)}>
            ❤️ {likes[p.id] || 0}
          </button>
        </div>
      ))}
    </div>
  );
}

export default BlogPostsPage;
