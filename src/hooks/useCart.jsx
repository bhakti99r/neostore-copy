import { useRecoilState } from "recoil";
import { cartState } from "./atoms"; // Import the cartState atom

const useCart = (userId) => {
  const [carts, setCarts] = useRecoilState(cartState);

  // Retrieve cart for a specific userId
  const userCart = carts[userId] || [];

  // Function to add product to the user's cart
  const addToCart = (product) => {
    const updatedCart = [...userCart, product];
    setCarts({
      ...carts,
      [userId]: updatedCart, // Update the cart for the specific user
    });
  };

  // Function to remove product from the user's cart
  const removeFromCart = (productId) => {
    const updatedCart = userCart.filter((item) => item.id !== productId);
    setCarts({
      ...carts,
      [userId]: updatedCart, // Update the cart for the specific user
    });
  };

  return {
    userCart,
    addToCart,
    removeFromCart,
  };
};

export default useCart;
