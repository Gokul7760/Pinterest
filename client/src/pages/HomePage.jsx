import { SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { demoPosts } from "../assets/demoPosts.js";
import PostGrid from "../components/PostGrid.jsx";
import { api } from "../services/api.js";

export default function HomePage() {
  const [params] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const sentinel = useRef(null);
const search = params.get("search") || "";

function getDemoPosts(search, category) {
  const normalizedSearch = search.trim().toLowerCase();

  return demoPosts.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const matchesSearch = !normalizedSearch ||
      [post.title, post.description, post.category, post.owner.name]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
}

  useEffect(() => {
    setPosts([]);
    setPage(1);
  }, [search, category]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api.posts({ page, limit: 12, search, category })
      .then((data) => {
        if (!active) return;
        setPosts((current) => page === 1 ? data.posts : [...current, ...data.posts]);
        setTotalPages(data.totalPages || 1);
        setCategories(["All", ...(data.categories || [])]);
      })
      .catch(() => {
        if (!active) return;
        setPosts(page === 1 ? getDemoPosts(search, category) : []);
        setTotalPages(1);
        setCategories(["All", "Design", "Travel", "Food", "Fashion", "Architecture", "Art", "Nature", "Product"]);
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [page, search, category]);

  useEffect(() => {
    if (!sentinel.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !loading && page < totalPages) setPage((current) => current + 1);
    }, { rootMargin: "420px" });
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [loading, page, totalPages]);

  return (
    <div className="page-shell">
      <section className="feed-header">
        <div>
          <p className="eyebrow">Visual discovery</p>
          <h1>Collect ideas worth returning to.</h1>
        </div>
        <div className="filter-panel">
          <SlidersHorizontal size={18} />
          <div className="category-scroll">
            {categories.map((item) => (
              <button key={item} className={item === category ? "active" : ""} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <PostGrid posts={posts} />
      {loading && <div className="loading">Loading fresh inspiration...</div>}
      <div ref={sentinel} className="sentinel" />
    </div>
  );
}
