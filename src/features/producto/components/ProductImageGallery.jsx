import { useState } from "react";

export default function ProductImageGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const displayImages = images.length > 0
    ? images
    : ["https://placehold.co/400x300/eee/aaa?text=sin+imagen"];

  return (
    <div style={{ display: "flex", gap: "12px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {displayImages.map((img, i) => (
          <div key={i} onClick={() => setActiveIndex(i)} style={{
            width: "56px", height: "56px", borderRadius: "4px",
            overflow: "hidden", cursor: "pointer", flexShrink: 0,
            border: i === activeIndex ? "2px solid #1976d2" : "2px solid #e0e0e0",
          }}>
            <img src={img} alt={`miniatura ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ))}
      </div>
      <div style={{ width: "280px", height: "300px", borderRadius: "4px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
        <img src={displayImages[activeIndex]} alt="imagen principal"
          style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
    </div>
  );
}
