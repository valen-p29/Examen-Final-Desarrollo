import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import ProductosPage       from "../features/producto/pages/ProductosPage";
import ProductoDetallePage from "../features/producto/pages/ProductoDetallePage";
import UsuariosPage        from "../features/usuarios/pages/UsuariosPage";
import UsuarioDetallePage  from "../features/usuarios/pages/UsuarioDetallePage";

export default function AppRouter() {
  const [page, setPage]                 = useState("products");
  const [productId, setProductId]       = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  function handleProductClick(id) {
    setProductId(id);
    setPage("detail");
  }

  function handleUserClick(user) {
    setSelectedUser(user);
    setPage("udetail");
  }

  function handleNavigate(dest) {
    setPage(dest);
    setProductId(null);
    setSelectedUser(null);
  }

  function renderPage() {
    switch (page) {
      case "products":
        return <ProductosPage onProductClick={handleProductClick} />;
      case "detail":
        return productId
          ? <ProductoDetallePage productId={productId} onBack={() => handleNavigate("products")} />
          : null;
      case "users":
        return <UsuariosPage onUserClick={handleUserClick} />;
      case "udetail":
        return selectedUser
          ? <UsuarioDetallePage user={selectedUser} onBack={() => handleNavigate("users")} />
          : null;
      default:
        return <ProductosPage onProductClick={handleProductClick} />;
    }
  }

  return (
    <MainLayout activePage={page} onNavigate={handleNavigate}>
      {renderPage()}
    </MainLayout>
  );
}
