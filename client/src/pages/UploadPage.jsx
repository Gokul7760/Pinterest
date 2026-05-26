import { ImagePlus, Send } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api.js";

const categories = ["Design", "Travel", "Food", "Fashion", "Architecture", "Art", "Nature", "Product"];

export default function UploadPage() {
  const navigate = useNavigate();
  const [preview, setPreview] = useState("");
  const [form, setForm] = useState({ title: "", description: "", category: categories[0], tags: "", image: null });
  const [error, setError] = useState("");

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function selectImage(event) {
    const image = event.target.files[0];
    setForm({ ...form, image });
    setPreview(image ? URL.createObjectURL(image) : "");
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));

    try {
      const post = await api.createPost(payload);
      navigate(`/posts/${post._id}`);
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="page-shell">
      <section className="upload-layout">
        <label className="upload-drop">
          {preview ? <img src={preview} alt="Preview" /> : <span><ImagePlus size={34} /> Choose an image</span>}
          <input type="file" accept="image/*" onChange={selectImage} required />
        </label>
        <form className="edit-form" onSubmit={submit}>
          <p className="eyebrow">Create post</p>
          <h1>Share something beautiful.</h1>
          {error && <p className="form-error">{error}</p>}
          <input name="title" value={form.title} onChange={update} placeholder="Title" required />
          <textarea name="description" value={form.description} onChange={update} placeholder="Description" rows="5" />
          <select name="category" value={form.category} onChange={update}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <input name="tags" value={form.tags} onChange={update} placeholder="Tags separated by commas" />
          <button className="wide-button"><Send size={18} /> Publish</button>
        </form>
      </section>
    </div>
  );
}
