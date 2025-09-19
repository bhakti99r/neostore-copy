import axios from "axios";

export const updateUserList = async (listType, item, setState, currentUser) => {
  if (!currentUser) {
    toast.error("Please log in to add items!");
    return;
  }

  try {
    const { data: user } = await axios.get(
      `http://localhost:3000/users/${currentUser.id}`
    );

    let updatedList = user[listType] || [];
    const existingItem = updatedList.find(
      (listItem) => listItem.productId === item.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      updatedList.push({ productId: item.id, quantity: 1 });
    }

    // Update database
    await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
      [listType]: updatedList,
    });

    setState(updatedList);
  } catch (error) {
    console.error(`Error updating ${listType}:`, error);
  }
};

export const removeProduct = async (
  productId,
  wishList,
  setWishList,
  currentUser
) => {
  debugger;
  if (!productId || !currentUser || !wishList) {
    return;
  }
  try {
    const updatedList = wishList.filter((item) => item.productId !== productId);
    // console.log(updatedList);
    setWishList(updatedList);

    await axios.patch(`http://localhost:3000/users/${currentUser.id}`, {
      wishlist: updatedList,
    });
  } catch (error) {
    console.log(error);
  }
};
