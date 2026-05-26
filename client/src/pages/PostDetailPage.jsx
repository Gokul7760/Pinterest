import { Bookmark, Heart, MessageCircle, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { demoPosts } from "../assets/demoPosts.js";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";

export default function PostDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setPost(null);
    setError("");
    api.post(id).then(setPost).catch((error) => {
      const demoPost = demoPosts.find((item) => item._id === id);
      if (demoPost) {
        setPost(demoPost);
        return;
      }
      setError(error.message);
    });
  }, [id]);

  async function like() {
    if (post._id.startsWith("demo-")) {
      setPost((current) => ({ ...current, likes: [...current.likes, "local-like"] }));
      return;
    }

    const result = await api.likePost(id);
    setPost((current) => ({
      ...current,
      likes: result.liked ? [...current.likes, user.id] : current.likes.filter((item) => item !== user.id)
    }));
  }

  async function save() {
    setSaved((current) => !current);
    if (post._id.startsWith("demo-")) return;
    await api.savePost(id);
  }

  async function submitComment(event) {
    event.preventDefault();
    if (!comment.trim()) return;
    if (post._id.startsWith("demo-")) {
      setPost((current) => ({
        ...current,
        comments: [
          ...current.comments,
          { _id: `local-${Date.now()}`, body: comment.trim(), user: { name: user.name } }
        ]
      }));
      setComment("");
      return;
    }

    const created = await api.comment(id, comment.trim());
    setPost((current) => ({ ...current, comments: [...current.comments, created] }));
    setComment("");
  }

  if (error) return <div className="page-shell"><div className="empty-state">{error}</div></div>;
  if (!post) return <div className="loading">Loading post...</div>;

  const liked = user && post.likes?.some((item) => item === user.id || item?._id === user.id);

  return (
    <div className="page-shell">
      <article className="detail-layout">
        <div className="detail-image">
          <img src={post.imageUrl} alt={post.title} />
        </div>
        <section className="detail-content">
          <span className="category-chip static">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <Link className="owner-large" to={`/u/${post.owner.username}`}>
            <span className="mini-avatar">{post.owner.avatar ? <img src={post.owner.avatar} alt="" /> : post.owner.name.charAt(0)}</span>
            <span><strong>{post.owner.name}</strong><small>@{post.owner.username}</small></span>
          </Link>
          <div className="action-row">
            <button onClick={like} disabled={!user} className={liked ? "active" : ""}><Heart size={19} /> {post.likes.length}</button>
            <button onClick={save} disabled={!user} className={saved ? "active" : ""}>
              <Bookmark size={19} /> {saved ? "Saved" : "Save"}
            </button>
          </div>
          <section className="comments">
            <h2><MessageCircle size={19} /> Comments</h2>
            {post.comments.map((item) => (
              <div key={item._id} className="comment">
                <strong>{item.user?.name}</strong>
                <p>{item.body}</p>
              </div>
            ))}
            {user ? (
              <form className="comment-form" onSubmit={submitComment}>
                <input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a thoughtful comment" />
                <button><Send size={18} /></button>
              </form>
            ) : (
              <Link to="/login" className="login-note">Log in to comment</Link>
            )}
          </section>
        </section>
      </article>
    </div>
  );
}
