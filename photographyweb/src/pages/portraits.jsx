import { useNavigate } from "react-router-dom";
import "../css/home.css";
import mariapix from "../assets/mariapix0046 2.jpg";
import mariapix1 from "../assets/mariapix0034 2.jpg";


// ── Add your portrait photos here ─────────────────────────────────────────
// Replace the `src` values with your actual image paths, e.g.:
// import mariapix from "../assets/mariapix0034 2.jpg";
// Then use: { id: 1, src: mariapix, caption: "Study I" }



const PHOTOS = [
  { id: 1, src: mariapix, caption: "Study I", aspectRatio: "2/3" },
  { id: 1, src: mariapix1, caption: "Study I", aspectRatio: "2/3" },
  // ...
];

export default function Portraits() {
  const navigate = useNavigate();

  return (
    <div className="gallery-root">

      {/* ── Nav ── */}
      <nav className="nav">
        <span className="nav-logo" onClick={() => navigate("/")}>Maria Musto</span>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navigate("/italy")}>Italy</button>
          <button className="nav-link" onClick={() => navigate("/portraits")}>Portraits</button>
          <button className="nav-link">Contact</button>
        </div>
      </nav>

      {/* ── Header ── */}
      <div className="gallery-header">
        <button className="gallery-back" onClick={() => navigate("/")}>← Back</button>
        <h1 className="gallery-title">Portraits</h1>
        <p className="gallery-subtitle">{PHOTOS.length} photographs</p>
      </div>

      {/* ── Masonry Grid ── */}
      <div className="photo-grid">
        {PHOTOS.map((photo) => (
          <div className="photo-item" key={photo.id}>
            {photo.src ? (
              <img src={photo.src} alt={photo.caption} />
            ) : (
              <div
                className="photo-placeholder"
                style={{ aspectRatio: photo.aspectRatio, background: "#f0ece6" }}
              />
            )}
            <p className="photo-caption">{photo.caption}</p>
          </div>
        ))}
      </div>

    </div>
  );
}