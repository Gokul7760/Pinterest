import { ArrowLeft, Eye, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", username: "", email: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email });
      navigate("/");
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-art">
        <Link to="/" className="back-link"><ArrowLeft size={18} /> Back to explore</Link>
        <div>
          <p className="eyebrow">Zuntra</p>
          <h1>{isRegister ? "Start building your visual library." : "Welcome back to your ideas."}</h1>
        </div>
      </section>
      <section className="auth-panel">
        <form className="auth-form" onSubmit={submit}>
          <h2>{isRegister ? "Create account" : "Log in"}</h2>
          {error && <p className="form-error">{error}</p>}
          {isRegister && (
            <>
              <label><UserRound size={17} /><input name="name" value={form.name} onChange={update} placeholder="Full name" required /></label>
              <label><Eye size={17} /><input name="username" value={form.username} onChange={update} placeholder="Username" required /></label>
            </>
          )}
          <label><Mail size={17} /><input type="email" name="email" value={form.email} onChange={update} placeholder="Email address" required /></label>
          {!isRegister && <p className="auth-hint">Enter your email to continue. No password needed.</p>}
          <button className="wide-button" disabled={submitting}>{submitting ? "Please wait..." : isRegister ? "Create account" : "Log in"}</button>
          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to Zuntra?"}
            <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create account"}</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
