import { useState, useEffect } from "react";
import { getProductById } from "../service/productService";
import ProductImageGallery from "../components/ProductImageGallery";

export default function ProductoDetallePage({ productId, onBack }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    async function cargarDetalle() {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(productId);
        setProduct(data);
      } catch (err) {
        setError("No se pudo cargar el detalle del producto.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    cargarDetalle();
  }, [productId]);

  if (loading) return <p style={{ padding: "24px", color: "#757575" }}>Cargando detalle...</p>;
  if (error)   return <p style={{ padding: "24px", color: "red" }}>{error}</p>;
  if (!product) return null;

  const images = (product.images || [])
    .map(img => img.replace(/["[\]]/g, "").trim())
    .filter(img => img.startsWith("http"));

  return (
    <div style={{ padding: "24px", minHeight: "100%" }}>
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: "8px", background: "none", border: "none", cursor: "pointer", color: "#1976d2", fontSize: "14px", marginBottom: "20px", padding: 0 }}>
        ← Volver a productos
      </button>

      <div style={{ backgroundColor: "white", borderRadius: "4px", padding: "24px", display: "flex", gap: "32px" }}>
        <ProductImageGallery images={images} />

        <div style={{ flex: 1 }}>
          <p style={{ margin: "0 0 4px", fontSize: "13px", color: "#757575" }}>Nuevo</p>
          <h1 style={{ margin: "0 0 12px", fontSize: "22px", fontWeight: 400 }}>{product.title}</h1>
          {product.category && (
            <span style={{ display: "inline-block", backgroundColor: "#1976d2", color: "white", padding: "2px 10px", borderRadius: "12px", fontSize: "12px", marginBottom: "16px" }}>
              {product.category.name}
            </span>
          )}
          <p style={{ margin: "0 0 4px", fontSize: "32px", fontWeight: 300 }}>${product.price}</p>
          <p style={{ margin: "0 0 20px", fontSize: "14px", color: "#00a650" }}>Envío gratis</p>
          <hr style={{ border: "none", borderTop: "1px solid #e0e0e0", margin: "0 0 16px" }} />
          <h3 style={{ margin: "0 0 10px", fontSize: "16px", fontWeight: 500 }}>Acerca de este producto</h3>
          <p style={{ margin: "0 0 24px", fontSize: "14px", color: "#424242", lineHeight: 1.6 }}>{product.description}</p>
          <button style={{ display: "block", width: "100%", padding: "14px", marginBottom: "8px", backgroundColor: "#1976d2", color: "white", border: "none", borderRadius: "4px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>
            COMPRAR AHORA
          </button>
          <button style={{ display: "block", width: "100%", padding: "14px", backgroundColor: "white", color: "#1976d2", border: "1px solid #e0e0e0", borderRadius: "4px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>
            AGREGAR AL CARRITO
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: "white", borderRadius: "4px", padding: "24px", marginTop: "16px" }}>
        <h2 style={{ margin: "0 0 12px", fontWeight: 400, fontSize: "18px" }}>Descripción</h2>
        <p style={{ margin: 0, fontSize: "14px", color: "#424242", lineHeight: 1.8 }}>{product.description}</p>
      </div>
    </div>
  );
}
