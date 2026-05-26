import { Bell, LogOut, Plus, Search, Sparkles, UserRound } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout() {
  const { user, logout } = useAuth();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("search") || "");
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    navigate(query.trim() ? `/?search=${encodeURIComponent(query.trim())}` : "/");
  }

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Zuntra home">
          <span className="brand-mark"><Sparkles size={18} /></span>
          <span>Zuntra</span>
        </Link>

        <form className="searchbar" onSubmit={submit}>
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ideas, styles, places" />
        </form>

        <nav className="nav-actions">
          <NavLink to="/" className="nav-link">Explore</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
          {user ? (
            <>
              <Link className="icon-button" to="/upload" title="Create post"><Plus size={20} /></Link>
              <button className="icon-button" title="Notifications"><Bell size={20} /></button>
              <Link className="avatar-button" to={`/u/${user.username}`} title="Profile">
                {user.avatar ? <img src={user.avatar} alt="" /> : <UserRound size={19} />}
              </Link>
              <button className="icon-button" onClick={logout} title="Log out"><LogOut size={19} /></button>
            </>
          ) : (
            <>
              <Link className="nav-link" to="/login">Log in</Link>
              <Link className="primary-pill" to="/register">Join</Link>
            </>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
