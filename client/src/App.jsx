import { Routes, Route, Navigate } from "react-router-dom";
import { SignedIn, SignedOut, SignIn, SignUp, UserProfile } from "@clerk/clerk-react";

import Home from "./pages/Home";
import Category from "./pages/Categories";
import Coupons from "./components/Coupons";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Coupons />
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/category/:categoryName" element={<Category />} />
        <Route 
          path="/product/:categoryName/:productName" 
          element={<ProductDetail />} 
        />

        {/* AUTH ROUTES */}
        <Route path="/sign-in/*" element={<SignIn routing="path" path="/sign-in" />} />
        <Route path="/sign-up/*" element={<SignUp routing="path" path="/sign-up" />} />

        {/* PROTECTED ROUTE — Only logged in users can access cart */}
        <Route
          path="/add-to-cart"
          element={
            <SignedIn>
              <Cart />
            </SignedIn>
          }
        />

        {/* If not signed in → redirect to login */}
        <Route
          path="/add-to-cart"
          element={
            <SignedOut>
              <Navigate to="/sign-in" />
            </SignedOut>
          }
        />

        {/* USER PROFILE */}
        <Route path="/profile" element={<UserProfile />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
