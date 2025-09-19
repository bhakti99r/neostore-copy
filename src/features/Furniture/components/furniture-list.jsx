import { useEffect, useState } from "react";
import { BiCart } from "react-icons/bi";
import { FaSearchPlus } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { CgMenuGridO } from "react-icons/cg";
import { TfiMenuAlt } from "react-icons/tfi";
import {
  MdOutlineKeyboardArrowLeft,
  MdKeyboardArrowRight,
} from "react-icons/md";
import axios from "axios";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  cartState,
  productData,
  wishListData,
} from "../../../lib/atom/apidata.atom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../shared/context/authProvider";
import { toast } from "react-toastify";

const FurnitureList = (prop) => {
  const navigate = useNavigate();
  const { showFilter } = prop;
  console.log(showFilter, "showFilter");

  // const [furniture, setFurniture] = useState([]);
  const [isGridActive, setIsGridActive] = useState(true); // Default to grid view
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const product = useRecoilValue(productData);

  const setProductState = useSetRecoilState(productData);

  const { currentUser } = useAuth(); // Get currentUser from context

  const furnitureData = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/products");

      setProductState(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!product || product.length === 0) {
      furnitureData();
    }
  }, [product, setProductState]);

  const gridView = () => {
    setIsGridActive(true);
  };

  const listView = () => {
    setIsGridActive(false);
  };

  // Get paginated items

  const lastItem = currentPage * itemsPerPage;
  const firstItem = lastItem - itemsPerPage;
  // const currentItem = product.slice(firstItem, lastItem);
  // const currentItem = product?.filter(item => item?.category === "furniture").slice(firstItem, lastItem);
  const currentItem = Array.isArray(product)
    ? product
        .filter((item) => item?.category === "furniture")
        .slice(firstItem, lastItem)
    : [];

  // Total number of pages
  const totalPages = Math.ceil(product.length / itemsPerPage);
  // /itemsPerPage
  // console.log(totalPages, "totalPages");

  const handlePageChange = (number) => {
    setCurrentPage(number);
  };

  const setWishList = useSetRecoilState(wishListData);
  console.log(setWishList, "setWishList");

  const cart = useRecoilValue(cartState);
  const setCart = useSetRecoilState(cartState); // ✅ Initialize setCart

  const goToCart = async (item) => {
    if (!currentUser) {
      toast.error("Please log in to add items to the cart!");
      return;
    }

    try {
      // Fetch only when necessary
      const { data: user } = await axios.get(
        `http://localhost:3000/users/${currentUser.id}`
      );

      let updatedCart = user.cart || [];

      const existingItem = updatedCart.find(
        (cartItem) => cartItem.productId === item.id
      );
      console.log(existingItem, "existingItem");
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        updatedCart.push({ productId: item.id, quantity: 1 });
      }

      // Update database
      await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
        cart: updatedCart,
      });

      // Update Recoil state
      setCart(updatedCart);

      toast.success("Item added to cart!");
    } catch (error) {
      console.error("Error updating cart:", error);
      toast.error("Failed to add item to cart. Please try again.");
    }
  };

  const goToWishList = async (item) => {
    if (!currentUser) {
      toast.error("Please log in to add items to the cart!");
      return;
    }
    console.log("item", item);

    try {
      const { data: user } = await axios.get(
        `http://localhost:3000/users/${currentUser.id}`
      );
      let updatedWishlist = user.wishlist || [];
      console.log(updatedWishlist, "updatedCart");

      const existingItem = updatedWishlist.find(
        (wishlistitem) => wishlistitem.productId === item.id
      );

      console.log(existingItem, "existingItem");

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        updatedWishlist.push({ productId: item.id, quantity: 1 });
      }

      // update database

      await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
        wishlist: updatedWishlist,
      });
      setWishList(updatedWishlist);
    } catch (error) {
      console.log(error);
    }
  };

  // const goToWishList = async (item) => {
  //   if (!currentUser) {
  //     toast.error("Please log in to add items to the wishlist!");
  //     return;
  //   }

  //   try {
  //     // Fetch current user data
  //     const { data: user } = await axios.get(
  //       `http://localhost:3000/users/${currentUser.id}`
  //     );

  //     let updatedWishlist = user.wishlist || [];

  //     // Check if item already exists in wishlist
  //     const existingItem = updatedWishlist.find(
  //       (wishlistItem) => wishlistItem.productId === item.id
  //     );

  //     if (!existingItem) {
  //       updatedWishlist.push({ productId: item.id, quantity: 1 });

  //       // Update database with new wishlist data
  //       await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
  //         wishlist: updatedWishlist,
  //       });

  //       // Update Recoil state
  //       setWishList(updatedWishlist);

  //       toast.success("Item added to wishlist!");
  //     } else {
  //       toast.info("Item already in wishlist!");
  //     }
  //   } catch (error) {
  //     console.log(error);
  //     toast.error("Failed to add item to wishlist. Please try again.");
  //   }
  // };

  return (
    <>
      <div className="flex items-center justify-start gap-3 my-5 sm:justify-end">
        <span className="mr-2 text-xsm md:text-xl">Sort by:</span>
        <select className="py-[8px] text-sm px-3 border border-[#E7E6EF] filter-right-dropdown text-black-400 focus:outline-none ">
          <option className="text-sm text-black">Best Match</option>
          <option className="text-sm text-black">bhjbhjd</option>
        </select>

        {/* Mobile Filter Button */}
        <button
          className="px-4 py-2 text-white bg-red-500 rounded md:hidden"
          onClick={showFilter}
        >
          Filter
        </button>
        <div className="flex items-center gap-2">
          <span className="font-light text-xsm md:text-xl">View</span>
          <CgMenuGridO
            className={`text-2xl cursor-pointer ${
              isGridActive ? "text-red" : "text-gray-500"
            }`}
            onClick={gridView}
          />
          <TfiMenuAlt
            className={`text-2xl cursor-pointer ${
              !isGridActive ? "text-red" : "text-gray-500"
            }`}
            onClick={listView}
          />
        </div>
      </div>
      <div
        className={`furniture-data grid grid-cols-1 gap-10 justify-between  mmx:grid-cols-2  lg:grid-cols-3 ${
          isGridActive ? "" : "grid-cols-1"
        }`}
      >
        {currentItem.length > 0 ? (
          currentItem.map((item, index) => {
            const finalprice =
              item.price - (item.price * item.discountPercentage) / 100;
            return (
              <div
                className={`furniture-item ${
                  isGridActive ? "" : "flex items-center gap-5"
                }`}
                key={item.id}
              >
                <div className="relative furniture-img-wrapper group">
                  <img
                    src={item.image}
                    alt={item.category}
                    className={`furniture-img  w-full object-contain bg-[#f6f6f6]
                    ${
                      isGridActive
                        ? "relative h-[200px] max-w-[290px]"
                        : "max-w-[300px] h-[200px]"
                    }`}
                  />
                  <div className="absolute hidden hovericons bottom-2 left-6 group-hover:block">
                    <BiCart onClick={() => goToCart(item)} />
                    <FaSearchPlus />
                    <FaRegHeart onClick={() => goToWishList(item)} />
                  </div>
                </div>
                <div
                  className={`furniture-item-values mt-2 ${
                    isGridActive ? "" : "flex flex-col gap-5"
                  }`}
                >
                  <p className="text-base text-black-900">{item.title}</p>
                  <div className="flex items-center gap-3">
                    <p className="text-base text-black-900">
                      ₹{finalprice.toFixed(2)}
                    </p>
                    <p className="text-xl line-through text-red">
                      ₹{item.price}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <>No items available</>
        )}
      </div>
      <div className="flex items-center justify-end gap-2 mt-16 pagination-controls">
        <button
          className="pagination-btn "
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <MdOutlineKeyboardArrowLeft />
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
          <button
            key={number}
            className={`pagination-btn text-black rounded-sm py-2 px-5 text-base cursor-pointer ${
              number === currentPage
                ? "bg-red text-white border-red"
                : "border-gray-300"
            }`}
            onClick={() => handlePageChange(number)}
          >
            {number}
          </button>
        ))}
        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <MdKeyboardArrowRight />
        </button>
      </div>
    </>
  );
};

export default FurnitureList;
