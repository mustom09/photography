import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/home.css";

import Mari2 from "../assets/mariapix0016.jpg";
import Mari3 from "../assets/hi.png";
import Mari4 from "../assets/caro.png";

const PHOTOS = [
  { id: 1, src: Mari3, caption: "taxi", aspectRatio: "2/3" },
  { id: 2, src: Mari2, caption: "ruins", aspectRatio: "2/3" },
  { id: 3, src: Mari4, caption: "lonely carousel", aspectRatio: "2/3" },
];

export default function Italy() {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [incomingIndex, setIncomingIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const openLightbox = (index) => {
    setSelectedIndex(index);
    setIncomingIndex(null);
    setIsTransitioning(false);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    setIncomingIndex(null);
    setIsTransitioning(false);
  };

  const changeSlide = (newIndex) => {
    if (isTransitioning || selectedIndex === null) return;

    setIncomingIndex(newIndex);
    setIsTransitioning(true);

    setTimeout(() => {
      setSelectedIndex(newIndex);
      setIncomingIndex(null);
      setIsTransitioning(false);
    }, 700);
  };

  const showNext = () => {
    changeSlide((selectedIndex + 1) % PHOTOS.length);
  };

  const showPrev = () => {
    changeSlide((selectedIndex - 1 + PHOTOS.length) % PHOTOS.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, isTransitioning]);

  return (
    <div className="gallery-root">
      <nav className="nav">
        <span className="nav-logo" onClick={() => navigate("/")}>Maria Musto</span>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navigate("/italy")}>Italy</button>
          <button className="nav-link" onClick={() => navigate("/portraits")}>Portraits</button>
          <button className="nav-link">Contact</button>
        </div>
      </nav>

      <div className="gallery-header">
        <button className="gallery-back" onClick={() => navigate("/")}>← Back</button>
        <h1 className="gallery-title">Italy</h1>
        <h2>inspired by l'eclisse</h2>
        <p className="gallery-subtitle">{PHOTOS.length} photographs</p>
      </div>

      <div className="photo-grid">
        {PHOTOS.map((photo, index) => (
          <div className="photo-item" key={photo.id}>
            <img
              src={photo.src}
              alt={photo.caption}
              onClick={() => openLightbox(index)}
              style={{ cursor: "pointer" }}
            />
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button
            className="lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
          >
            ×
          </button>

          <button
            className="lightbox-arrow left"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
          >
            ‹
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-image-frame">
              <img
                className="lightbox-image current-image"
                src={PHOTOS[selectedIndex].src}
                alt={PHOTOS[selectedIndex].caption}
              />

              {incomingIndex !== null && (
                <img
                  className="lightbox-image incoming-image"
                  src={PHOTOS[incomingIndex].src}
                  alt={PHOTOS[incomingIndex].caption}
                />
              )}
            </div>

            <p className="lightbox-caption">
              {incomingIndex !== null
                ? PHOTOS[incomingIndex].caption
                : PHOTOS[selectedIndex].caption}
            </p>
          </div>

          <button
            className="lightbox-arrow right"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}