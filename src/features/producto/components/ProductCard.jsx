import { useState } from "react";

export default function ProductCard({ product, onClick }) {
  const [hovered, setHovered] = useState(false);
  const rawImg = product.images?.[0] ?? "";
  const imgUrl = rawImg.replace(/["[\]]/g, "").trim();
  const hasValidImg = imgUrl.startsWith("http");

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "white",
        border: "1px solid #e0e0e0",
        borderRadius: "4px",
        overflow: "hidden",
        cursor: "pointer",
        boxShadow: hovered ? "0 4px 12px rgba(0,0,0,.15)" : "0 1px 3px rgba(0,0,0,.08)",
        transition: "box-shadow .2s",
      }}
    >
      <div style={{ height: "180px", backgroundColor: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {hasValidImg ? (
          <img src={imgUrl} alt={product.title} loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={e => { e.target.style.display = "none"; }} />
        ) : (
          <span style={{ color: "#aaa", fontSize: "14px" }}>Sin imagen</span>
        )}
      </div>
      <div style={{ padding: "12px" }}>
        <h3 style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: 400, color: "#1565c0", textDecoration: "underline" }}>
          {product.title}
        </h3>
        <p style={{ margin: "0 0 12px", fontSize: "12px", color: "#757575", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {product.description}
        </p>
        <p style={{ margin: 0, textAlign: "right", fontSize: "18px", color: "#333" }}>
          ${product.price}
        </p>
      </div>
    </div>
  );
}
