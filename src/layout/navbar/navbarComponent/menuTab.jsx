import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const MenuTab = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUrlSegment = location.pathname.split('/')[1] || "home";

  const [current, setCurrent] = useState(currentUrlSegment);

  const navlist = [
    { label: "Home", key: "home" },
    { label: "Furniture", key: "furniture" },
    { label: "Home Décor", key: "home-decor" },
    { label: "Blog", key: "blog" },
    { label: "Sale", key: "sale" },
    { label: "More", key: "more" },
  ];

  const ActiveUrlList = {
    home: ["home"],
    furniture: ["furniture"],
    "home-decor": ["home-decor"],
    blog: ["blog"],
    sale: ["sale"],
    more: ["more"],
  };

  // Handle menu item click
  const handleMenuClick = (key) => {
    setCurrent(key);
    navigate(`/${key}`);
  };

  // Update the active menu item based on URL
  useEffect(() => {
    const foundKey = Object.keys(ActiveUrlList).find((key) =>
      ActiveUrlList[key].includes(currentUrlSegment)
    );
    setCurrent(foundKey || currentUrlSegment);
  }, [currentUrlSegment]);

  return (
    <ul className="flex flex-col gap-7 menu-tab md:flex-row">
      {navlist.map((item) => (
        <li
          key={item.key}
          className={`text-base font-light text-red w-max cursor-pointer xsm:text-blue-600 sm:text-gray-200 md:text-black-800  ${
            current === item.key ? "active" : ""
          }`}
          onClick={() => handleMenuClick(item.key)}
        >
          {item.label??9}
        </li>
      ))}
    </ul>
  );
};

export default MenuTab;
