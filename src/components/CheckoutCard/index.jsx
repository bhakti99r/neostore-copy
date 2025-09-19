import { useState } from "react";
import { PrimaryBtn } from "../ui/Button";
import { useNavigate } from "react-router-dom";

export const CheckoutCard = ({
  totalPrice,
  totalDiscount,
  finalTotal,
  showCheckoutBtn,
  checkoutCart,
  showShoppingCartBtn,
}) => {
  const navigate = useNavigate();

  return (
    <div className="p-7 border border-solid border-gray-400 rounded-sm h-max max-w-[350px] w-full flex flex-col gap-4">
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
      {showCheckoutBtn && (
        <>
          <PrimaryBtn text="Checkout" onClick={checkoutCart} />
          <button
            className="p-3 py-4 text-sm text-red-500 border border-solid rounded-sm border-red"
            onClick={() => navigate("/home")}
          >
            Continue Shopping
          </button>
        </>
      )}

      {showShoppingCartBtn && (
        <button
          className="p-3 py-4 text-sm text-red-500 border border-solid rounded-sm border-red"
          onClick={() => navigate("/cart")}
        >
          Back to Shopping Cart
        </button>
      )}
    </div>
  );
};
