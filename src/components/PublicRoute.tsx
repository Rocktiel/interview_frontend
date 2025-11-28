import React from "react";
import { Navigate } from "react-router-dom";
import { useIsAuthenticated } from "../store/hooks"; // Oturum durumunu okuyan hook

interface PublicRouteProps {
  children: React.ReactNode;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  // Oturum durumunu kontrol et
  const isAuthenticated = useIsAuthenticated();

  // Eğer kullanıcı zaten oturum açmışsa, ürün listesi yönlendir
  if (isAuthenticated) {
    return <Navigate to="/products" replace />;
  }

  // Oturum açık değilse, alt bileşeni göster
  return <>{children}</>;
};

export default PublicRoute;
