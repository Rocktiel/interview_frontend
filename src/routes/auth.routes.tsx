import PublicRoute from "../components/PublicRoute";
import LoginPage from "../pages/Auth/LoginPage";

export const authRoutes = [
  {
    path: "/",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
];
