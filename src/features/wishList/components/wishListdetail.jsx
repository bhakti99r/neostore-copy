import { useEffect, useState } from "react";
import { cartState, wishListData } from "../../../lib/atom/apidata.atom";
import { useRecoilValue, useSetRecoilState } from "recoil";
import axios from "axios";
import { PrimaryBtn } from "../../../components/ui/Button";
import { CgMenuGridR } from "react-icons/cg";
import { TfiMenuAlt } from "react-icons/tfi";
import { useAuth } from "../../../shared/context/authProvider";
import { toast } from "react-toastify";
import { IoIosClose } from "react-icons/io";
import { removeProduct, updateUserList } from "../../../shared/updateUser";

const WishListdetail = () => {
  const [wishListState, setWishListState] = useState([]);
  const wishList = useRecoilValue(wishListData);
  const [gridActive, setGridActive] = useState(true);

  const { currentUser } = useAuth(); // Get currentUser from context
  console.log(wishListState, "wishListState");
  const setCart = useSetRecoilState(cartState); // ✅ Initialize setCart
  const setWishList = useSetRecoilState(wishListData);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: allProducts } = await axios.get(
          `http://localhost:3000/products`
        );

        const updatedWishList = wishList
          .map((wishlistItem) => {
            const product = allProducts.find(
              (p) => p.id === wishlistItem.productId
            );
            return product
              ? { ...product, quantity: wishlistItem.quantity }
              : null;
          })
          .filter((item) => item !== null);

        setWishListState(updatedWishList);
      } catch (error) {
        console.log(error);
      }
    };
    if (wishList.length > 0) {
      fetchData();
    }
  }, [wishList]);

  const gridView = () => {
    setGridActive(true);
  };

  const lineView = () => {
    setGridActive(false);
  };

  // const addToCart = async (item) => {
  //   try {
  //     const { data: user } = await axios.get(
  //       `http://localhost:3000/users/${currentUser.id}`
  //     );

  //     let updatedCart = user.cart || [];
  //     console.log(updatedCart);

  //     const existingItem = updatedCart.find(
  //       (cartItem) => cartItem.productId === item.id
  //     );

  //     console.log(existingItem);
  //     if (existingItem) {
  //       existingItem.quantity += 1;
  //     } else {
  //       updatedCart.push({
  //         productId: item.id,
  //         quantity: 1,
  //       });
  //     }

  //     // update database

  //     await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
  //       cart: updatedCart,
  //     });
  //     setCart(updatedCart);
  //     toast.success("Item added to cart!");
  //   } catch (error) {
  //     console.error("Error updating cart:", error);
  //   }
  // };

  const addToCart = (item) => {
    updateUserList("cart", item, setCart, currentUser);
    removeList(item);
  };

  const removeList = (item) => {
    console.log(item);
    if (!item) {
      return;
    }
    console.log(item);
    removeProduct(item.id, wishList, setWishList, currentUser);
  };

  return (
    <>
      {wishListState.length > 0 ? (
        <div className="flex justify-end items-center my-10 gap-5">
          <CgMenuGridR
            className={`text-3xl cursor-pointer`}
            onClick={gridView}
          />
          <TfiMenuAlt
            className={`text-3xl cursor-pointer`}
            onClick={lineView}
          />
        </div>
      ) : null}
      <div
        className={`grid gap-4 ${gridActive ? "grid-cols-2" : " grid-cols-1"}`}
      >
        {wishListState.length > 0 ? (
          wishListState.map((item) => (
            <div
              className="flex border border-[#BFBFBF] gap-5 p-3 w-full"
              key={item.id}
            >
              <img src={item.image} className="h-[230px]" alt={item.title} />
              <div className="flex justify-center flex-col gap-3 w-full">
                <p className="text-xl">{item.title}</p>
                <p className="text-xl">Quantity: {item.quantity}</p>
                <p className="text-xl">Size:{"40X60 cm"}</p>
                <div className="flex items-center">
                  <p className="text-xl">
                    Price:{" "}
                    <span className="mr-3 text-gray line-through">
                      ₹{item.price}
                    </span>
                    <span>
                      ₹
                      {item.price -
                        (item.price * item.discountPercentage) / 100}
                    </span>
                  </p>
                </div>
                <PrimaryBtn
                  text="Add To Cart"
                  className="w-full"
                  onClick={() => addToCart(item)}
                />
              </div>
              <div>
                <IoIosClose
                  className="text-3xl"
                  onClick={() => removeList(item)}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="text-xl text-gray">Wishlist is empty</p>
        )}
      </div>
    </>
  );
};

export default WishListdetail;
