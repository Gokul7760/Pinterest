import { Bookmark, Grid2X2, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PostGrid from "../components/PostGrid.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api.js";

export default function ProfilePage() {
  const { username } = useParams();
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("created");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", bio: "", avatar: "" });

  useEffect(() => {
    api.profile(username).then((data) => {
      setProfile(data);
      setForm({ name: data.user.name, bio: data.user.bio || "", avatar: data.user.avatar || "" });
    });
  }, [username]);

  async function saveProfile(event) {
    event.preventDefault();
    const updated = await api.updateProfile(form);
    setUser(updated);
    setProfile((current) => ({ ...current, user: { ...current.user, ...updated } }));
    setEditing(false);
  }

  if (!profile) return <div className="loading">Loading profile...</div>;

  const isOwner = user?.username === profile.user.username;
  const posts = activeTab === "created" ? profile.posts : profile.savedPosts;

  return (
    <div className="page-shell">
      <section className="profile-hero">
        <div className="profile-avatar">
          {profile.user.avatar ? <img src={profile.user.avatar} alt="" /> : profile.user.name.charAt(0)}
        </div>
        <div>
          <p className="eyebrow">@{profile.user.username}</p>
          <h1>{profile.user.name}</h1>
          <p>{profile.user.bio || "Curating sharp visual ideas on Zuntra."}</p>
        </div>
        {isOwner && <button className="secondary-button" onClick={() => setEditing(!editing)}><Pencil size={17} /> Edit</button>}
      </section>

      {editing && (
        <form className="profile-editor" onSubmit={saveProfile}>
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" />
          <input value={form.avatar} onChange={(event) => setForm({ ...form, avatar: event.target.value })} placeholder="Avatar URL" />
          <textarea value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} placeholder="Bio" />
          <button className="wide-button">Save profile</button>
        </form>
      )}

      <div className="tabs">
        <button className={activeTab === "created" ? "active" : ""} onClick={() => setActiveTab("created")}><Grid2X2 size={18} /> Created</button>
        <button className={activeTab === "saved" ? "active" : ""} onClick={() => setActiveTab("saved")}><Bookmark size={18} /> Saved</button>
      </div>
      <PostGrid posts={posts} />
    </div>
  );
}
