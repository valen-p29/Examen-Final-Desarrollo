import { useState, useEffect } from "react";
import { getProducts } from "../service/productService";
import ProductCard from "../components/ProductCard";

export default function ProductosPage({ onProductClick }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  useEffect(() => {
    async function cargarProductos() {
      try {
        const data = await getProducts(12);
        setProducts(data);
      } catch (err) {
        setError("No se pudieron cargar los productos.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    cargarProductos();
  }, []);

  if (loading) return <p style={{ padding: "24px", color: "#757575" }}>Cargando productos...</p>;
  if (error)   return <p style={{ padding: "24px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ margin: "0 0 20px", fontWeight: 400, fontSize: "22px" }}>Products Available</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} onClick={() => onProductClick(product.id)} />
        ))}
      </div>
    </div>
  );
}
