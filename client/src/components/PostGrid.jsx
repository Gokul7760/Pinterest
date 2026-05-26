import PostCard from "./PostCard.jsx";

export default function PostGrid({ posts }) {
  if (!posts.length) {
    return <div className="empty-state">No posts found. Try another search or category.</div>;
  }

  return (
    <section className="masonry-grid">
      {posts.map((post) => <PostCard key={post._id} post={post} />)}
    </section>
  );
}
