import { SectionTitle } from "../../../shared/components/sectionTitle/sectionTitle";
import jaguarChair from "../../../assets/images/homepage/jaguar-chair.svg";
import woodenChair from "../../../assets/images/homepage/wooden-chair.svg";
import sofaCouch from "../../../assets/images/homepage/sofa-couch.svg";
import modernClock from "../../../assets/images/homepage/modern-clock.svg";
import deskLamp from "../../../assets/images/homepage/desk-lamp.svg";
// import { useState } from "react";

const Trending = () => {
  const trendingData = [
    {
      img: woodenChair,
      label: "White Wooden Chair",
      value: "₹1200.00",
    },
    {
      img: sofaCouch,
      label: "Modern Sofa Couch with Wood",
      value: "₹1200.00",
    },
    {
      img: jaguarChair,
      label: "Armen Living Jaguar Chair",
      value: "₹1200.00",
    },
    {
      img: modernClock,
      label: "Modern Clock",
      value: "₹1200.00",
    },
    {
      img: deskLamp,
      label: "Globe Desk Lamp",
      value: "₹1200.00",
    },
  ];

  return (
    <div className="container">
      <SectionTitle
        title={"TRENDING"}
        subtitle={
          "Explore a wide range of affordable, well-designed and functional home furnishing solutions"
        }
      />
      <div className="flex justify-between gap-10 trending-card">
        {trendingData.map((item, index) => (
          <div key={index}>
            <img src={item.img} className="trending-card-img" />
            <div>
              <p className="mb-1 text-base text-black-600">{item.label}</p>
              <p className="text-base text-black-800">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trending;
