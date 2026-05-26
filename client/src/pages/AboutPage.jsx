import { BadgeCheck, Globe2, Image, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Image,
    title: "Visual-first discovery",
    body: "Zuntra helps people browse, save, and organize ideas through imagery that feels fast, clear, and inspiring."
  },
  {
    icon: ShieldCheck,
    title: "Creator-friendly tools",
    body: "Uploads, profiles, saves, likes, and comments are designed around simple workflows that keep creators in control."
  },
  {
    icon: Globe2,
    title: "Built to scale",
    body: "The product uses a modular React frontend, Express REST APIs, and MongoDB data models ready for growing communities."
  }
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="about-hero">
        <div className="about-copy">
          <p className="eyebrow">About Zuntra</p>
          <h1>We help people turn visual inspiration into organized ideas.</h1>
          <p>
            Zuntra is a modern discovery platform for collecting design, fashion, food, travel,
            architecture, product, and art references in one clean visual workspace.
          </p>
          <div className="about-actions">
            <Link to="/" className="wide-button compact-button"><Sparkles size={18} /> Explore ideas</Link>
            <Link to="/register" className="secondary-button">Join Zuntra</Link>
          </div>
        </div>
        <div className="about-image-grid" aria-label="Zuntra visual inspiration collage">
          <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80" alt="" />
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80" alt="" />
          <img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=700&q=80" alt="" />
        </div>
      </section>

      <section className="about-stats">
        <div><strong>8+</strong><span>Discovery categories</span></div>
        <div><strong>24/7</strong><span>Idea access</span></div>
        <div><strong>100%</strong><span>Visual workspace</span></div>
      </section>

      <section className="about-section">
        <div>
          <p className="eyebrow">Our Mission</p>
          <h2>Make inspiration useful.</h2>
        </div>
        <p>
          People save images because they carry taste, context, and intent. Zuntra turns that habit
          into a focused product experience where users can discover new ideas, upload their own
          references, build personal collections, and return to what matters.
        </p>
      </section>

      <section className="value-grid">
        {values.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="value-card">
              <span><Icon size={22} /></span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          );
        })}
      </section>

      <section className="about-section company-band">
        <div>
          <p className="eyebrow">Company</p>
          <h2>Designed for creators, collectors, and curious teams.</h2>
        </div>
        <div className="company-points">
          <p><BadgeCheck size={18} /> Clean browsing with responsive masonry layouts.</p>
          <p><Users size={18} /> Profiles that make every user collection feel personal.</p>
          <p><Sparkles size={18} /> Smooth interactions for saving, liking, commenting, and uploading.</p>
        </div>
      </section>
    </div>
  );
}
