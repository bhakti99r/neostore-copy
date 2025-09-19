import { useRecoilState } from "recoil";
import { Slider } from "../../shared/components/slider";
import BestSellers from "./components/bestSellers";
import ShopByDepartment from "./components/shopByDepartment";
import SpecialOffer from "./components/specialOffer";
import Trending from "./components/trending";
import "./landingCss/shopByDepartment.scss";
import axios from "axios";
import { useEffect } from "react";
import { productData } from "../../lib/atom/apidata.atom";
import FurnitureEveryBudget from "./components/furnitureEveryBudget";
import OurBlog from "./components/ourBlog";
import SignupForNews from "./components/signupForNews";


export const Landing = () => {
  const [productState, setProductState] = useRecoilState(productData);

  // console.log(productState,"productState");
  
  const furnitureData = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/products");
      console.log(data,"data1");
      setProductState(data)
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    furnitureData();
  }, []);

  return (
    <div className="flex flex-col gap-12">
      <Slider />
      <ShopByDepartment />
      <Trending />
      <SpecialOffer />
      <FurnitureEveryBudget productState={productState}/>
      <BestSellers productState={productState} />
      <OurBlog productState={productState}/>
      <SignupForNews/>
    </div>
  );
};
