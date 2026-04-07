"use client";

export default function SpiralBinding() {
  const rings = Array.from({ length: 13 }, (_, i) => i);

  return (
    <div className="spiral-binding" aria-hidden="true">
      {rings.map((i) => (
        <div className="spiral-ring" key={i} />
      ))}
    </div>
  );
}
