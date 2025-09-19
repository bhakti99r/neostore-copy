import { SectionTitle } from "../../../shared/components/sectionTitle/sectionTitle";
import star from "../../../assets/images/homepage/star.svg";
import table from "../../../assets/images/homepage/table.svg";
import chair from "../../../assets/images/homepage/chair.svg";
import lamp from "../../../assets/images/homepage/lamp.svg";
import sofa from "../../../assets/images/homepage/sofa.svg";
import cupboard from "../../../assets/images/homepage/cupboard.svg";

const ShopByDepartment = () => {
  const department = [
    {
      label: "Popular",
      img: star,
    },
    {
      label: "Chair",
      img: chair,
    },
    {
      label: "Table",
      img: table,
    },
    {
      label: "Sofa",
      img: sofa,
    },
    {
      label: "Cupboard",
      img: cupboard,
    },
    {
      label: "Lamp",
      img: lamp,
    },
  ];
  return (
    <div className="container">
      <SectionTitle
        title={"Shop by Department"}
        subtitle={"Sitewide Discounts & Savings of up to 25%"}
      />
      <div className="flex justify-center gap-6">
        {department.map((item, index) => (
          <div className="shop-department-card" key={index}>
            <img src={item.img} alt="star" className="mb-5" />
            <p className="shop-department-card-label">{item.label}</p>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default ShopByDepartment;
