import axios from "axios";
import { useEffect, useState } from "react";
import { CiHeart } from "react-icons/ci";
import { IoIosClose } from "react-icons/io";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { PrimaryBtn } from "../../components/ui/Button";
import {
  cartState,
  productData,
  wishListData,
} from "../../lib/atom/apidata.atom";
import { useAuth } from "../../shared/context/authProvider";
import { updateUserList } from "../../shared/updateUser";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckoutCard } from "../../components/CheckoutCard";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [removeProduct, setRemoveProduct] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState(false);
  // console.log(selectedItem, "selectedItem");
  const { currentUser } = useAuth(); // Get currentUser from context
  const cart = useRecoilValue(cartState);
  const setCart = useSetRecoilState(cartState);
  const setWishList = useSetRecoilState(wishListData);
  // console.log(setWishList, "setWishList");

  const product = useRecoilValue(productData);

  const openRemoveModal = (cartItems) => {
    setSelectedItem(cartItems);
    console.log(cartItems, "item");

    setRemoveProduct(true);
  };

  const closeRemoveModal = (item) => {
    setRemoveProduct(false);
    setSelectedItem(null);
    goToWishList(item);
  };

  const removeFromCart = async (productId) => {
    if (!productId) return;
    console.log("Removing item with ID:", productId); // Log the id

    try {
      const updatedCart = cart.filter((item) => item.productId !== productId);
      setCart(updatedCart);
      // Update local cartItems state immediately for UI refresh
      setCartItems(cartItems.filter((item) => item.id !== productId));

      await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
        cart: updatedCart,
      });
      // setCart(cart.filter((item) => item.id !== selectedItem.id));
      console.log("Item removed successfully!");
      closeRemoveModal();
    } catch (error) {
      console.error("Error removing item from cart:", error);
    }
  };

  const goToWishList = async (item) => {
    if (!item) {
      return;
    }
    await updateUserList("wishlist", item, setWishList, currentUser);
    removeFromCart(item.id);
  };

  // const removeFromCart = async () => {
  //   if (!selectedItem || !selectedItem.id) return;

  //   try {
  //     const updatedCart = cart.filter(
  //       (item) => item.productId !== selectedItem.id
  //     );
  //     setCart(updatedCart); // Update state immediately

  //     // Send updated cart to backend
  //     await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
  //       cart: updatedCart,
  //     });

  //     closeRemoveModal();
  //   } catch (error) {
  //     console.error("Error removing item from cart:", error);
  //   }
  // };

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const { data: allProducts } = await axios.get(
          "http://localhost:3000/products"
        );

        // Match cart items with product details
        const updatedCart = cart
          .map((cartItem) => {
            const product = allProducts.find(
              (p) => p.id === cartItem.productId
            );
            return product ? { ...product, quantity: cartItem.quantity } : null;
          })
          .filter((item) => item !== null);

        setCartItems(updatedCart);
      } catch (error) {
        console.error("Error fetching cart items:", error);
      }
    };

    if (cart.length > 0) {
      fetchCartItems();
    }
  }, [cart]);

  const handleQtyChange = async (productId, newQty) => {
    try {
      // Optimistically update local state before API request
      const updatedCart = cart.map((item) =>
        item.productId === productId ? { ...item, quantity: newQty } : item
      );
      setCart(updatedCart); // Update Recoil state immediately

      // Send the update to the server
      await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
        cart: updatedCart,
      });

      // console.log("Cart updated successfully!");
    } catch (error) {
      console.error("Error updating cart:", error);
    }
  };

  const calculateTotals = (cartItems) => {
    return cartItems.reduce(
      (acc, item) => {
        const qty = item.quantity;
        const price = item.price;
        const discount = (price * item.discountPercentage) / 100;
        const totalDiscount = discount * qty;

        acc.totalPrice += price * qty;
        acc.totalDiscount += totalDiscount;
        acc.finalTotal += (price - discount) * qty;
        return acc;
      },
      { totalPrice: 0, totalDiscount: 0, finalTotal: 0 }
    );
  };

  const { totalPrice, totalDiscount, finalTotal } = calculateTotals(cartItems);
  const location = useLocation();
  const checkoutCart = () => {
    navigate("/checkout", {
      state: { cartItems, totalPrice, totalDiscount, finalTotal },
    });
  };

  return (
    <>
      <div className="furniture-page bg-[url('../../assets/images/furniture/furniture-banner.svg')] h-[153px] w-full">
        <div className="container">
          <div className="flex items-center text-xl h-[150px]">
            <span className="pr-3 mr-3 leading-normal border-r border-solid border-red">
              Home
            </span>
            <span className="leading-normal text-red"> Cart</span>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="flex justify-between gap-10 py-20">
          <div className="flex flex-col flex-1 gap-5">
            {cartItems.length > 0 ? (
              cartItems.map((item) => {
                // const item = cartItem.item; // Access the nested 'item' property

                return (
                  <div
                    className="flex justify-between gap-5 p-4 border border-gray-400 border-solid rounded-sm"
                    key={item.id}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name || "product"}
                        className="h-[160px] object-contain"
                      />
                      <div className="flex flex-col gap-3">
                        <p className="text-xl text-gray-300">{item.title}</p>
                        <div className="flex gap-4">
                          <span className="text-[#C2C2C2] text-xl">
                            ₹{item.price}
                          </span>
                          <span className="text-[#333333] text-xl">
                            {item.price -
                              (item.price * item.discountPercentage) / 100}
                          </span>
                        </div>
                        <p className="text-base font-medium text-[#FE3F3F]">
                          you save:{" "}
                          <span>
                            ₹
                            {item.price -
                              (item.price -
                                (item.price * item.discountPercentage) / 100)}
                          </span>
                          <span>
                            (
                            {Math.round(
                              ((item.price -
                                (item.price -
                                  (item.price * item.discountPercentage) /
                                    100)) /
                                item.price) *
                                100
                            )}
                            %)
                          </span>
                        </p>
                        <div className="flex items-center gap-3">
                          <select
                            className="bg-[#F2F2F2] text-[#333333]  
                            p-3 rounded-sm text-base focus-visible:ring-2 
                           focus-visible:ring-gray-200"
                            value={item.quantity}
                            onChange={(e) =>
                              handleQtyChange(item.id, parseInt(e.target.value))
                            }
                          >
                            {[1, 2, 3, 4, 5].map((qty) => (
                              <option
                                key={qty}
                                value={qty}
                                className="text-[#333333] font-normal"
                              >
                                Qty:{qty}
                              </option>
                            ))}
                          </select>
                          <div className="flex items-center gap-3 text-red">
                            <CiHeart
                              className="text-xl cursor-pointer"
                              onClick={() => goToWishList(item)}
                            />
                            <span className="text-base">Move to Wishlist</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <IoIosClose
                      className="text-2xl"
                      onClick={() => openRemoveModal(item)}
                    />
                  </div>
                );
              })
            ) : (
              <p className="text-xl text-gray">cart is empty</p>
            )}
          </div>

          {/* <div className="p-7 border border-solid border-gray-400 rounded-sm h-max max-w-[350px] w-full flex flex-col gap-4">
            <h5>Apply coupon</h5>
            <div className="flex justify-between p-3 text-sm bg-black-200">
              <span className="text-gray-300">Apply Coupon</span>
              <span className="text-[#333333]">View Coupon</span>
            </div>
            <p className="text-base font-medium text-gray-300">Price Detail</p>
            <div>
              <ul className="p-4 bg-black-200">
                <li className="flex justify-between mb-3 text-sm">
                  <span>Total Price</span>
                  <span>₹{totalPrice}</span>
                </li>
                <li className="flex justify-between mb-3 text-sm">
                  <span>Discount on Price</span>
                  <span>₹{totalDiscount}</span>
                </li>
                <li className="flex justify-between mb-3 text-sm">
                  <span>Coupon</span>
                  <span>Apply Coupon</span>
                </li>
                <li className="flex justify-between mb-3 text-sm">
                  <span>Shipping Charges</span>
                  <span>₹0.00</span>
                </li>
              </ul>
              <div className="flex justify-between p-4 text-xl text-white bg-black-400">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>
            <PrimaryBtn text="Checkout" onClick={checkoutCart} />
            <button className="p-3 py-4 text-sm text-red-500 border border-solid rounded-sm border-red">
              Continue Shopping
            </button>
          </div> */}
          <CheckoutCard
            totalPrice={totalPrice}
            totalDiscount={totalDiscount}
            finalTotal={finalTotal}
            showCheckoutBtn={true}
            checkoutCart={checkoutCart}
          />
        </div>
      </div>

      {removeProduct && selectedItem && (
        <div className="fixed inset-0 z-10 flex items-center justify-center w-screen bg-black bg-opacity-50">
          <div className="w-2/5 overflow-y-auto bg-white rounded-lg shadow-lg p-7 custom-scrollbar">
            <button
              className="flex justify-end w-full"
              onClick={closeRemoveModal}
            >
              <IoIosClose className="text-5xl" />
            </button>
            <div className="flex flex-col justify-center gap-3 mt-4 text-center">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-[135px] object-contain mb-4 rounded-lg"
              />
              <h2 className="mb-4 text-base font-semibold text-black-600 md:text-xl">
                Remove from cart?
              </h2>
              <p className="text-base text-black-600">
                You can save product to your wishlist to use later.
              </p>
              <div className="flex justify-center gap-7 mt-4 max-w-[80%] w-full mx-auto">
                <button
                  className="text-gray-300 btn bg-black-200"
                  onClick={() => removeFromCart(selectedItem.id)}
                >
                  Remove
                </button>
                <button
                  className="btn btn-red"
                  onClick={() => closeRemoveModal(selectedItem)}
                >
                  Move to wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
