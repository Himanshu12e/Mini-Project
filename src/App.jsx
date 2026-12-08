import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Auth from "./pages/Auth";
import { StoreProvider } from "./context/StoreContext";
import { useStore } from "./context/StoreContext";

// Requires authentication to view store pages
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useStore();
  return isAuthenticated ? children : <Navigate to="/" replace />;
}

// Redirects to home if already authenticated
function GuestRoute({ children }) {
  const { isAuthenticated } = useStore();
  return isAuthenticated ? <Navigate to="/home" replace /> : children;
}

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing: Auth page if not logged in, Home if logged in */}
          <Route
            path="/"
            element={
              <GuestRoute>
                <Auth />
              </GuestRoute>
            }
          />
                    {/* Store home (requires login) */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          {/* Store pages (require login) */}
          <Route
            path="/product/:id"
            element={
              <ProtectedRoute>
                <ProductDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          {/* Legacy login/signup routes redirect to landing */}
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/signup" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
