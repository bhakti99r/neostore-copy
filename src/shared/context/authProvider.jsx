import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { useSetRecoilState } from "recoil";
import { cartState, wishListData } from "../../lib/atom/apidata.atom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const setCart = useSetRecoilState(cartState); // ✅ Reset cart state when user changes
  const setWishlist = useSetRecoilState(wishListData); // ✅ Handle wishlist

  useEffect(() => {
    // Restore session on page refresh
    const session = sessionStorage.getItem("session");
    const storedUserId = sessionStorage.getItem("userId");
    if (session === "active" && storedUserId) {
      fetchUser(storedUserId);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async (userId) => {
    try {
      const { data } = await axios.get(`http://localhost:3000/users/${userId}`);
      setCurrentUser(data);
      setIsAuthenticated(true);
      const userCart = Array.isArray(data.cart) ? data.cart : [];
      setCart(userCart);
      sessionStorage.setItem("cartState", JSON.stringify(userCart));

      // wishlist
      const userWishlist = Array.isArray(data.wishlist) ? data.wishlist : [];
      setWishlist(userWishlist);
      sessionStorage.setItem("wishListData", JSON.stringify(userWishlist));
    } catch (error) {
      console.error("Failed to fetch user", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = (userId) => {
    setIsAuthenticated(true);

    sessionStorage.setItem("session", "active");
    sessionStorage.setItem("userId", userId);
    fetchUser(userId); // Fetch user details and store in state
    console.log("User logged in:", userId);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCart([]); // ✅ Clear cart on logout
    setWishlist([]); // ✅ Clear wishlist
    sessionStorage.removeItem("session");
    sessionStorage.removeItem("session");
    sessionStorage.removeItem("userId");
    sessionStorage.removeItem("cartState");
    sessionStorage.removeItem("wishListData");
    console.log("User logged out");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, currentUser, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
