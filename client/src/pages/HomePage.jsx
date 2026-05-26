import { Flame, Grid2X2, LayoutGrid, SlidersHorizontal, TrendingUp } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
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
  const [sort, setSort] = useState("popular");
  const [density, setDensity] = useState("comfortable");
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

  const visiblePosts = useMemo(() => {
    const sortedPosts = [...posts];

    if (sort === "popular") {
      sortedPosts.sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0));
    }

    if (sort === "latest") {
      sortedPosts.sort((a, b) => String(b._id).localeCompare(String(a._id)));
    }

    return sortedPosts;
  }, [posts, sort]);

  const categoryLabel = category === "All" ? "all categories" : category;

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
          <p className="feed-subtitle">Browse curated visual references, save what clicks, and move quickly between categories.</p>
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

      <section className="feed-toolbar">
        <div className="result-summary">
          <strong>{visiblePosts.length}</strong>
          <span>{visiblePosts.length === 1 ? "idea" : "ideas"} in {categoryLabel}</span>
        </div>
        <div className="toolbar-actions">
          <div className="segmented-control" aria-label="Sort posts">
            <button className={sort === "popular" ? "active" : ""} onClick={() => setSort("popular")}><Flame size={16} /> Popular</button>
            <button className={sort === "latest" ? "active" : ""} onClick={() => setSort("latest")}><TrendingUp size={16} /> Latest</button>
          </div>
          <div className="icon-segment" aria-label="Feed density">
            <button title="Comfortable grid" className={density === "comfortable" ? "active" : ""} onClick={() => setDensity("comfortable")}><LayoutGrid size={17} /></button>
            <button title="Compact grid" className={density === "compact" ? "active" : ""} onClick={() => setDensity("compact")}><Grid2X2 size={17} /></button>
          </div>
        </div>
      </section>

      {search && (
        <div className="search-context">
          Showing matches for <strong>{search}</strong>
        </div>
      )}

      <PostGrid posts={visiblePosts} density={density} />
      {loading && <div className="skeleton-grid" aria-label="Loading posts">
        {Array.from({ length: 6 }).map((_, index) => <span key={index} />)}
      </div>}
      <div ref={sentinel} className="sentinel" />
    </div>
  );
}
