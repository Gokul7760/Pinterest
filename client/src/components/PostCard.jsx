import { Bookmark, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  const postUrl = `/posts/${post._id}`;

  return (
    <article className="post-card">
      <Link to={postUrl} className="post-image-link">
        <img src={post.imageUrl} alt={post.title} loading="lazy" />
        <span className="category-chip">{post.category}</span>
      </Link>
      <div className="post-meta">
        <h3><Link to={postUrl}>{post.title}</Link></h3>
        <Link to={`/u/${post.owner?.username}`} className="owner-row">
          <span className="mini-avatar">{post.owner?.avatar ? <img src={post.owner.avatar} alt="" /> : post.owner?.name?.charAt(0)}</span>
          <span>{post.owner?.name}</span>
        </Link>
        <div className="stat-row">
          <span><Heart size={15} /> {post.likes?.length || 0}</span>
          <span><Bookmark size={15} /> Save</span>
        </div>
      </div>
    </article>
  );
}
