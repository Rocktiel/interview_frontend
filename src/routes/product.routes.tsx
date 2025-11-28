import { lazy, Suspense } from "react";
import LoadingFallback from "../components/LoadingFallback";
import ProductDetail from "../pages/Product/ProductDetail";
import PrivateRoute from "../components/PrivateRoute";
import AddProductFinal from "../pages/Product/AddProduct/AddProductFinal";
import AddProductStepOne from "../pages/Product/AddProduct/AddProductStepOne";
import AddProductStepTwo from "../pages/Product/AddProduct/AddProductStepTwo";

const ProductList = lazy(() => import("../pages/Product/ProductList"));

export const productRoutes = [
  {
    path: "/products",
    element: (
      <PrivateRoute>
        <Suspense fallback={<LoadingFallback />}>
          <ProductList />
        </Suspense>
      </PrivateRoute>
    ),
  },
  {
    path: "/products/:id",
    element: (
      <PrivateRoute>
        <ProductDetail />
      </PrivateRoute>
    ),
  },
  {
    path: "/addProductBasicInfo",
    element: (
      <PrivateRoute>
        <AddProductStepOne />
      </PrivateRoute>
    ),
  },
  {
    path: "/addProductPricing",
    element: (
      <PrivateRoute>
        <AddProductStepTwo />
      </PrivateRoute>
    ),
  },
  {
    path: "/addProduct",
    element: (
      <PrivateRoute>
        <AddProductFinal />
      </PrivateRoute>
    ),
  },
];
