import { PrimaryBtn } from "../../../components/ui/Button";
import { SectionTitle } from "../../../shared/components/sectionTitle/sectionTitle";

const FurnitureEveryBudget = (prop) => {
  const { productState } = prop;
  console.log(productState, "1");

  return (
    <div className="container">
      <SectionTitle
        title={"FURNITURE FOR EVERY BUDGET"}
        subtitle={
          "From glam vibes to laid-back comfort, these sofas all have one thing in common—and that’s amazing value."
        }
      />
      <div className="furniturebudget">
        {productState?.length > 0 ? (
          productState
            .filter((item) => item.price >= 10)
            .slice(3, 7)
            .map((item, index) => (
              <div key={index} className="furniturebudget-item">
                <img
                  src={item.image || "path/to/placeholder.jpg"}
                  alt={item.name || "Product"}
                  height={100}
                  // width={100}
                />
                <div className="flex items-end justify-between gap-5 p-3">
                  <div>
                    <p className="text-xl text-black-600 w-max">Product Under</p>
                    <p className="text-xl text-red">₹{item.price}</p>
                  </div>
                  <PrimaryBtn text={"Shop now"} />
                </div>
              </div>
            ))
        ) : (
          <p>No products available</p>
        )}
      </div>
    </div>
  );
};

export default FurnitureEveryBudget;
