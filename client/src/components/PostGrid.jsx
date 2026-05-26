import PostCard from "./PostCard.jsx";

export default function PostGrid({ posts, density = "comfortable" }) {
  if (!posts.length) {
    return (
      <div className="empty-state">
        <strong>No ideas found</strong>
        <span>Try a different search or category.</span>
      </div>
    );
  }

  return (
    <section className={`masonry-grid ${density === "compact" ? "compact" : ""}`}>
      {posts.map((post) => <PostCard key={post._id} post={post} />)}
    </section>
  );
}
