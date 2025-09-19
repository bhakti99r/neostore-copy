import { useRecoilValue, useSetRecoilState } from "recoil";
import { productData } from "../../lib/atom/apidata.atom";

const HomeDecor = () => {
  const product = useRecoilValue(productData);
  const setProductState = useSetRecoilState(productData);

  console.log(product, "product");

  return (
    <div className="container">
      <div>hello</div>
      <div>hello</div>
    </div>
  );
};

export default HomeDecor;
