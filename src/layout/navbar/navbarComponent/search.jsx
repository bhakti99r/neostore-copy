import { IoMdSearch } from "react-icons/io";
import { FaUser } from "react-icons/fa6";
import { IoMdHeart } from "react-icons/io";
import { RiShoppingBag2Fill } from "react-icons/ri";
import { useAuth } from "../../../shared/context/authProvider";
import { Link, useNavigate } from "react-router-dom";
import { CiLogout } from "react-icons/ci";

const Search = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
  };

  const goToFavourite = () => {
    navigate("/favourite");
  };
  return (
    <div className="flex items-center gap-5">
      <div className="flex items-center bg-black-200 search-wrapper">
        <input type="text" placeholder="Search..." className="text-sm" />
        <IoMdSearch className="text-2xl text-black-800" />
      </div>
      {/* <div> */}
      <CiLogout
        className="text-xl text-black-800 cursor-pointer"
        onClick={handleLogout}
      />
      {/* <FaUser
        className="text-xl text-black-800 cursor-pointer"
        onClick={handleLogout}
      /> */}
      <IoMdHeart
        className="text-xl text-black-800 cursor-pointer"
        onClick={goToFavourite}
      />
      <Link to="/cart">
        <RiShoppingBag2Fill className="text-xl text-black-800" />
      </Link>
      {/* </div> */}
    </div>
  );
};

export default Search;
