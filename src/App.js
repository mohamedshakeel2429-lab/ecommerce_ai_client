import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage    from "./pages/LoginPage";
import SignupPage   from "./pages/SignupPage";
import LandingPage  from "./pages/LandingPage";
import ShopPage     from "./pages/ShopPage";
import DealsPage    from "./pages/DealsPage";
import CartPage from "./pages/CartPage"; 
 

import { AuthProvider }  from "./context/AuthContext";
import { CartProvider }  from "./context/CartContext";
import ProtectedRoute    from "./components/ProtectedRoute";

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
      <Router>
        <Routes>

          {/* ── Public routes ─────────────────────────────────── */}
          <Route path="/login"  element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
         

          {/* ── Protected routes ──────────────────────────────── */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <LandingPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/shop"
            element={
              <ProtectedRoute>
                <ShopPage />
              </ProtectedRoute>
            }
          />
          

          <Route
            path="/deals"
            element={
              <ProtectedRoute>
                <DealsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />

          {/* ── Fallback: redirect unknown paths to home ───────── */}
          <Route path="*" element={<LoginPage />} />

        </Routes>
      </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;