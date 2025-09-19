import { FaStar } from "react-icons/fa";

const Filter = () => {
  const filterSections = [
    {
      title: "Product Brand",
      options: [
        "Coaster Furniture",
        "Fusion Dot High Fashion",
        "Unique Furnitture Restor",
        "Dream Furnitture Flipping",
        "Young Repurposed",
        "Green DIY furniture",
      ],
    },
    {
      title: "Discount Offer",
      options: ["20% Cashback", "5% Cashback Offer", "25% Discount Offer"],
    },
    {
      title: "Rating Item",
      options: [
        { label: "1 Star", count: 2341 },
        { label: "2 Stars", count: 1203 },
        { label: "3 Stars", count: 1567 },
        { label: "4 Stars", count: 876 },
        { label: "5 Stars", count: 945 },
      ],
    },
    {
      title: "Price Filter",
      options: [
        "₹0.00 - ₹1500.00",
        "₹1500.00 - ₹3500.00",
        "₹3500.00 - ₹5000.00",
        "₹5000.00 +",
      ],
    },
    // {
    //   title:"Filter By Color",
    //   options:[
    //     "Blue","Orange","Brown","Green","Cream"
    //   ]
    // }
  ];

  return (
    <>
      {filterSections.map((section) => (
        <div key={section.title}>
          <p className="pb-2 mt-12 mb-5 text-sm border-b border-black border-solid w-max md:text-xl text-black-800">
            {section.title}
          </p>
          {section.options.map((option) => {
            const rating = parseInt(option); 
            return(
              <div key={option} className="flex items-center gap-4 mb-3">
              <input type="checkbox" id={`${section.title}-${option}`} />
              <label
                htmlFor={`${section.title}-${option}`}
                className="flex text-base text-black-400"
              >
                {section.title === "Rating Item"
                  ? [...Array(5)].map((_, i) => (
                    <FaStar
                          key={i}
                          color={i < rating ? "gold" : "gray"} // Highlight the stars
                        />
                    ))
                  : option}
              </label>
            </div>
            )
          })}
        </div>
      ))}
    </>
  );
};

export default Filter;
