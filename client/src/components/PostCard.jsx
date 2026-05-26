import { Bookmark, Eye, Heart, Share2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  const postUrl = `/posts/${post._id}`;
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [liked, setLiked] = useState(false);
  const [shared, setShared] = useState(false);

  function toggleLike() {
    setLiked((current) => !current);
    setLikes((count) => liked ? Math.max(0, count - 1) : count + 1);
  }

  function sharePost() {
    setShared(true);
    window.setTimeout(() => setShared(false), 1400);
  }

  return (
    <article className="post-card">
      <Link to={postUrl} className="post-image-link">
        <img src={post.imageUrl} alt={post.title} loading="lazy" />
        <span className="category-chip">{post.category}</span>
        <span className="image-overlay">
          <span><Eye size={17} /> View</span>
        </span>
      </Link>
      <div className="post-meta">
        <h3><Link to={postUrl}>{post.title}</Link></h3>
        <Link to={`/u/${post.owner?.username}`} className="owner-row">
          <span className="mini-avatar">{post.owner?.avatar ? <img src={post.owner.avatar} alt="" /> : post.owner?.name?.charAt(0)}</span>
          <span>{post.owner?.name}</span>
        </Link>
        <div className="stat-row">
          <button type="button" className={liked ? "active" : ""} aria-pressed={liked} onClick={toggleLike}><Heart size={15} /> {likes}</button>
          <button type="button" className={saved ? "active" : ""} aria-pressed={saved} onClick={() => setSaved((current) => !current)}>
            <Bookmark size={15} /> {saved ? "Saved" : "Save"}
          </button>
          <button type="button" className={shared ? "active" : ""} onClick={sharePost} title="Copy post link">
            <Share2 size={15} /> {shared ? "Copied" : "Share"}
          </button>
        </div>
      </div>
    </article>
  );
}
