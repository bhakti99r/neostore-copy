import { useNavigate } from "react-router-dom";
import WishListdetail from "./components/wishListdetail";
import { useRecoilValue } from "recoil";
import { wishListData } from "../../lib/atom/apidata.atom";

const WishList = () => {
  const navigate = useNavigate();
  const goToHomepage = () => {
    navigate("/home");
  };
  const wishList = useRecoilValue(wishListData);

  return (
    <>
      <div className="furniture-page bg-[url('../../assets/images/furniture/furniture-banner.svg')] h-[153px] w-full">
        <div className="container">
          <div className="flex items-center text-xl h-[150px]">
            <span className="pr-3 mr-3 leading-normal border-r border-solid border-red">
              Cart
            </span>
            <span className="leading-normal text-red">Favourite</span>
          </div>
        </div>
      </div>
      <div className="container">
        {wishList.length > 0 ? (
          <WishListdetail />
        ) : (
          <div className="max-w-[500px] w-full mx-auto flex flex-col gap-6 items-center justify-center h-[300px]">
            <h2 className="text-2xl text-black-900 font-medium">
              SAVE YOUR FAVOURITE ITEMS
            </h2>
            <p className="text-base text-black-900 font-normal text-center">
              Want to save the items that you love? Just click on the heart
              symbol beside the item and it will show up here.
            </p>
            <button
              className="btn btn-red max-w-[321px]"
              onClick={goToHomepage}
            >
              Browse now
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default WishList;
