"use client";

import { useState } from "react";
import Image from "next/image";

const SEASON_IMAGES = {
  winter: "/hero-winter.png",
  spring: "/hero-spring.png",
  summer: "/hero-summer.png",
  autumn: "/hero-autumn.png",
};

export default function CalendarHero({
  month,
  year,
  season,
  onPrev,
  onNext,
  monthNames,
}) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="hero-section" id="hero-section">
      <div
        className="hero-image-wrapper"
        style={{ opacity: imgLoaded ? 1 : 0.3 }}
      >
        <Image
          src={SEASON_IMAGES[season]}
          alt={`${monthNames[month]} ${year} - ${season} landscape`}
          fill
          style={{ objectFit: "cover" }}
          priority
          onLoad={() => setImgLoaded(true)}
        />
      </div>

      <div className="hero-overlay" />

      {/* Smooth organic wave separator */}
      <div className="hero-wave">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,80 L0,35 C120,55 240,20 360,28 C480,36 600,58 720,45 C840,32 960,15 1080,25 C1200,35 1320,55 1440,40 L1440,80 Z"
            fill="var(--bg-calendar)"
          />
          <path
            d="M0,80 L0,50 C180,30 360,60 540,48 C720,36 900,20 1080,35 C1260,50 1350,60 1440,55 L1440,80 Z"
            fill="var(--accent)"
            opacity="0.08"
          />
        </svg>
      </div>

      <div className="hero-content">
        <div className="hero-year">{year}</div>
        <h2 className="hero-month">{monthNames[month]}</h2>
      </div>

      <div className="hero-nav">
        <button
          className="hero-nav-btn"
          onClick={onPrev}
          aria-label="Previous month"
          id="prev-month-btn"
        >
          ‹
        </button>
        <button
          className="hero-nav-btn"
          onClick={onNext}
          aria-label="Next month"
          id="next-month-btn"
        >
          ›
        </button>
      </div>
    </div>
  );
}
