import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";


// const {persistAtom}=recoilPersist({
//   key:"cartState",
//   storage:sessionStorage
// })

const { persistAtom } = recoilPersist({
  key: "persistedAtoms",
  storage: sessionStorage, // Uses sessionStorage to persist state
});

export const productData = atom({
    key: 'productData', // unique ID (with respect to other atoms/selectors)
    default: '', // default value (aka initial value)
  });

  
export const productData1 = atom({
  key: 'productData1', // unique ID (with respect to other atoms/selectors)
  default: '', // default value (aka initial value)
});

export const cartState=atom({
  key:"cartState",
  default:[], //default empty array
  effects_UNSTABLE: [persistAtom], // ✅ Enables persistence
});

export const wishListData = atom({
    key: "wishListData", // unique ID (with respect to other atoms/selectors)
    default: [], // default value (aka initial value)
    effects_UNSTABLE: [persistAtom], // ✅ Enables persistence
});