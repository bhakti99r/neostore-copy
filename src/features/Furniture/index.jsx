import { useState } from "react";
import "../Furniture/css/furniture.scss";
import Filter from "./components/filter";
import FurnitureList from "./components/furniture-list";

export const Furniture = () => {
  const [filter,setFilter]=useState(false);
  const showFilter =()=>{
    setFilter(!filter) 
  }
  return (
    <>
      <div className="furniture-page bg-[url('../../assets/images/furniture/furniture-banner.svg')] h-[153px] w-full">
        <div className="container">
          <div className="flex items-center text-xl h-[150px]">
            <span className="pr-3 mr-3 leading-normal border-r border-solid border-red">Home</span> <span className="leading-normal text-red"> Furniture</span>
          </div>
        </div>
      </div>

      <div>
        <div className="container">
          <div className="flex justify-between mt-5 gap-7">
            <div className="w-full filter hidden md:block max-w-[400px] sm:max-w-[270px] ">
              <Filter />
            </div>
            <div className="flex-1 furniture-right ">              
              <FurnitureList showFilter={showFilter} />
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Filter Modal */}
      {filter && (
        <div className="fixed inset-0 z-10 w-screen bg-black bg-opacity-50 ">
          <div className="w-4/5 p-5 overflow-y-auto bg-white shadow-lg h-[100%] custom-scrollbar">
            <h2 className="mb-4 text-base font-semibold md:text-xl">Filter</h2>
            <Filter />
            <div className="flex justify-end gap-3 mt-4">
              <button className="px-4 py-2 text-white bg-gray-300 rounded" onClick={showFilter}>
                Close
              </button>
              <button className="px-4 py-2 text-white bg-red-500 rounded" onClick={showFilter}>
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
