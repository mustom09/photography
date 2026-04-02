import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/home.css";
import cover1 from "../assets/cover.jpg";
import cover2 from "../assets/000019480013.jpg";
import canon from "../assets/c.jpg";
import olympus from "../assets/o.jpg";

export default function Home() {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="home-root">

      {/* ── Nav ── */}
      <nav className="nav">
        <span className="nav-logo" onClick={() => navigate("/")}>Maria Musto</span>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navigate("/italy")}>Italy</button>
          <button className="nav-link" onClick={() => navigate("/portraits")}>Portraits</button>
          <button className="nav-link">Contact</button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <main className={`hero ${visible ? "visible" : ""}`}>
        <div className="hero-img-wrap">
          <img
            className="hero-img"
            src={cover1}
            alt="Maria Musto"
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <div className="hero-img-fallback" />
        </div>

        <div className="hero-text">
          <p className="hero-eyebrow">Maria Musto Photography</p>
          <h1 className="hero-title">Portfolio</h1>
          <p className="hero-bio">
            Usually accompanied by song.
          </p>
          <div className="hero-series">
            <button className="series-btn" onClick={() => navigate("/italy")}>Italy →</button>
            <button className="series-btn" onClick={() => navigate("/portraits")}>Portraits →</button>
          </div>
        </div>
      </main>

      {/* ── About ── */}
      <section className="about-section">
        <div className="about-text">
          <p className="hero-eyebrow">About</p>
          <h2 className="about-title">Behind<br /><em>the lens</em></h2>
          <p className="about-bio">
            Write something about yourself here — where you're from, what draws
            you to photography, what you're always chasing in a frame.
          </p>
          <p className="about-bio">
            A second paragraph if you want one. Maybe about how you shoot, the
            light you love, the places that feel like home.
          </p>
        </div>
        <div className="hero-img-wrap">
            
          <img
            className="hero-img"
            src={cover2}
            alt="Maria Musto"
            onError={(e) => { e.target.style.display = "none"; }}
          />
        
          <div className="hero-img-fallback" />
        </div>
      </section>

      {/* ── Cameras ── */}
      {/* ── Cameras ── */}
    <section className="cameras-section">
    <p className="cameras-eyebrow">My Cameras</p>
    <div className="cameras-grid">
        <div className="camera-card">
        <p className="camera-name">Canon AE-1</p>
        <div className="camera-img-wrap">
            <img src={canon} alt="Canon AE-1" />
        </div>
        </div>
        <div className="camera-card">
        <p className="camera-name">Olympus Stylus 80</p>
        <div className="camera-img-wrap">
            <img src={olympus} alt="Olympus Stylus 80" />
        </div>
        </div>
    </div>
    </section>
      {/* ── Footer ── */}
      <footer className="footer">
        <span>© {new Date().getFullYear()} Maria Musto</span>
        <div className="footer-links">
          <span>Instagram</span>
          <span>Email</span>
        </div>
      </footer>

    </div>
  );
}