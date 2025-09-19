import { FaRegStar, FaStar } from "react-icons/fa";
import { SectionTitle } from "../../../shared/components/sectionTitle/sectionTitle";
import { IoIosHeart } from "react-icons/io";
import { RiShoppingBag2Fill } from "react-icons/ri";
import { useState } from "react";


const BestSellers = (prop) => {
  const { productState } = prop;
  console.log(productState, "productState");

  const [rating, setRating] = useState(0);
  const maxRating = 5; // Assuming a 5-star rating system
  const stars = [];

  for (let i = 1; i <= maxRating; i++) {
    if (i <= rating) {
      stars.push(<FaStar key={i} color="gold" />);
    } else {
      stars.push(<FaRegStar key={i} color="gray" />);
    }
  }
  return (
    <div className="container">
      <SectionTitle
        title={"Bestsellers"}
        subtitle={"Sitewide Discounts & Savings of up to 25%"}
      />
      <div className="bestproduct">
        {productState && productState.length > 0
          ? productState?.slice(0, 6)?.map((item) => {
              const finalprice =
                item.price - (item.price * item.discountPercentage) / 100;
              return (
                <div key={item.id}>
                  <img
                    src={item.image}
                    alt="Product Image"
                    width={100}
                    // height={100}
                  />
                  <div className="flex flex-col gap-5">
                    <div className="flex gap-2">{stars}</div>
                    <p className="text-base">{item.title}</p>
                    <div className="flex gap-3">
                      <span className="text-base text-gray-400 line-through">
                        ₹{item.price}
                      </span>
                      <span className="text-base">
                        ₹{Math.floor(finalprice)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <IoIosHeart className="text-xl border border-1" />
                      <RiShoppingBag2Fill className="text-xl border border-1" />
                    </div>
                  </div>
                </div>
              );
            })
          : "No products available"}
      </div>
      <div className="flex items-center gap-5 mt-10">
        <div className="newarrival">
          <p className="text-sm">NEW ARRIVALS</p>
          <p className="text-xl">Sofa Style 2021</p>
          <a href="#" className="text-base">Shop now</a>
        </div>

        <div className="perfectfit">
          <p className="text-sm">NEW ARRIVALS</p>
          <p className="text-xl">Perfect fit for your home</p>
          <a href="#" className="text-base">Shop now</a>
        </div>
        <div className="newcollection">
          <p className="text-sm">NEW ARRIVALS</p>
          <p className="text-xl">New Collection</p>
          <a href="#" className="text-base">Shop now</a>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;
