import "./header.scss";
import logo from "../../assets/images/NeoSTORE.svg";
import { Navbar } from "../navbar";
import { useState } from "react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navbarCloseMenu =()=>{
    setIsMenuOpen(false)
  }

  return (
    <header className="py-4">
      <div className="container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <img src={logo} alt="NeoSTORE logo" className="w-40 sm:w-48" />

          {/* Navbar for larger screens */}
          <div className="hidden md:block">
            <Navbar />
          </div>

          {/* Hamburger icon for mobile */}
          <div className="md:hidden">
            <button
              className="text-base text-black"
              aria-label="Toggle menu"
              onClick={handleMenuToggle}
            >
              {
                isMenuOpen?"✕":"☰"
              }
            </button>
          </div>
        </div>

        {/* Show the navbar if menu is open on mobile */}
        {isMenuOpen && (
          <div className="absolute flex flex-col mt-4 bg-white right-0 p-5 shadow-[0px_0px_15px_2px_#0000000F] z-10 md:hidden">
            <Navbar navbarCloseMenu={navbarCloseMenu} />
          </div>
        )}
      </div>
    </header>
  );
};
