import { Route, Routes } from "react-router-dom";
import { Login } from "../module/login";
import { Landing } from "../features/Landing";
import { Furniture } from "../features/Furniture";
import { ProtectedRoute } from "../shared/context/protectedRoute"; // Import ProtectedRoute
import Cart from "../features/Cart";
import WishList from "../features/wishList";
import HomeDecor from "../features/HomeDecor";
import Checkout from "../features/Checkout";
import Parent from "../features/Furniture/Parent";

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Landing />
          </ProtectedRoute>
        }
      />
      <Route
        path="/furniture"
        element={
          <ProtectedRoute>
            <Furniture />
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
        path="/favourite"
        element={
          <ProtectedRoute>
            <WishList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/home-decor"
        element={
          <ProtectedRoute>
            <HomeDecor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/parent"
        element={
          <ProtectedRoute>
            <Parent />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default Routing;
