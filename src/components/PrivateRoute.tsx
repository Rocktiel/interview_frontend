import React from "react";
import { Navigate } from "react-router-dom";
import { useIsAuthenticated } from "../store/hooks"; // Oturum durumunu okuyan hook

// Bu bileşen, sadece oturum açmış kullanıcılar için içindeki içeriği gösterir.
interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  // Oturum durumunu kontrol
  const isAuthenticated = useIsAuthenticated();

  // Eğer kullanıcı oturum açmamışsa (token yoksa), Login sayfasına yönlendir.
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Oturum açıksa, alt bileşeni göster
  return <>{children}</>;
};

export default PrivateRoute;
