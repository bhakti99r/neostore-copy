import { LuMapPinned } from "react-icons/lu";
import { FaShippingFast } from "react-icons/fa";
import { RiBillLine } from "react-icons/ri";
import { MdOutlinePayments } from "react-icons/md";
import ShippingAddress from "./Component/shippingAddress";
import { CheckoutCard } from "../../components/CheckoutCard";
import { useLocation } from "react-router-dom";
import { useState } from "react";

const Checkout = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const location = useLocation();
  const { cartItems, totalPrice, totalDiscount, finalTotal } =
    location.state || {};

  console.log(cartItems, totalPrice, totalDiscount, finalTotal);
  return (
    <>
      <div className="furniture-page bg-[url('../../assets/images/furniture/furniture-banner.svg')] h-[153px] w-full">
        <div className="container">
          <div className="flex items-center text-xl h-[150px]">
            <span className="pr-3 mr-3 leading-normal border-r border-solid border-red">
              Home
            </span>
            <span className="leading-normal text-red">Checkout</span>
          </div>
        </div>
      </div>
      <div className="container">
        <ol className="flex items-center gap-5 justify-end my-10">
          <li className="flex items-center gap-4">
            {currentStep}
            <LuMapPinned
              className={`text-5xl border border-dashed border-gray rounded-full py-2 text-gray ${
                currentStep >= 1 ? "text-red" : "text-gray"
              }`}
            />
            <span
              className={`text-xl text-gray ${
                currentStep >= 1 ? "text-red" : "text-gray"
              }`}
            >
              Address
            </span>
          </li>
          <li className="flex items-center gap-4">
            <FaShippingFast className="text-5xl border border-dashed rounded-full py-2 text-gray" />
            <span className="text-xl text-gray">Shipping</span>
          </li>
          <li className="flex items-center gap-4">
            <RiBillLine className="text-5xl border border-dashed rounded-full py-2" />
            <span className="text-xl text-gray">Billing</span>
          </li>
          <li className="flex items-center gap-4">
            <MdOutlinePayments className="text-5xl border border-dashed rounded-full py-2" />
            <span className="text-xl text-gray">Payment</span>
          </li>
        </ol>
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-8">
            <ShippingAddress />
          </div>
          <div className="col-span-4">
            <CheckoutCard
              totalPrice={totalPrice}
              totalDiscount={totalDiscount}
              finalTotal={finalTotal}
              showShoppingCartBtn={true}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
