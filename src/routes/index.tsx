import NotFoundPage from "../pages/NotFound/NotFoundPage";
import { authRoutes } from "./auth.routes";
import { productRoutes } from "./product.routes";

export const appRoutes = [
  ...authRoutes,
  ...productRoutes,
  {
    path: "*",
    element: <NotFoundPage />,
  },
];
