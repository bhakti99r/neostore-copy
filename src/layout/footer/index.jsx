import "./footer.scss";
import logo from "../../assets/images/NeoSTORE.svg";
import { PrimaryBtn } from "../../components/ui/Button";
import { MdEmail } from "react-icons/md";
import { MdFacebook } from "react-icons/md";
import { IoLogoInstagram } from "react-icons/io";
import { AiFillTwitterCircle } from "react-icons/ai";

export const Footer = () => {
  const footerList = () => [
    {
      listItem: "Catagories",
      items: {
        Popular: "Popular",
        Chair: "Chair",
        Table: "Table",
        Sofa: "Sofa",
        Cupboard: "Cupboard",
        Lamp: "Lamp",
      },
    },
    {
      listItem: "CUSTOMER SERVICE",
      items: {
        MyAccount: "My Account",
        Discount: "Discount",
        Returns: "Returns",
        OrdersHistory: "Orders History",
        OrderTracking: "Order Tracking",
      },
    },
    {
      listItem: "Furniture",
      items: {
        Living: "Living Room Furniture",
        DiscBar: "DiscBar Furnitureount",
        Bedroom: "Bedroom Furniture",
        Kids: "Kids Furniture",
        Accent: "Accent Furniture",
      },
    },
    {
      listItem: "USEFUL LINKS",
      items: {
        Promotions: "Promotions",
        Sitemap: "Sitemap",
      },
    },
  ];
  return (
    <>
      <footer className="mt-10 text-base font-light text-white bg-black footer py-7">
        <div className="container">
          <div className="flex flex-col md:justify-between md:flex-row">
            <ul>
              <li>
                <div>
                  <img src={logo} alt="logo" />
                  <div
                    className="flex items-center justify-between w-full gap-5 mt-10 bg-white
                   rounded-sm max-w-[290px] sm:max-w-[350px] subscribe-email-wrapper p-[2px_2px_2px_10px]"
                  >
                      <MdEmail className="text-xl text-red-500 " />
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Your email adress"
                        className="font-bold text-red subscribe-email-input
                         placeholder:text-red-500 placeholder:text-base focus:outline-none
                         w-[133px]"
                      />
                    </div>
                    <PrimaryBtn text={"subscribe"} className="w-[120px]" />
                  </div>
                  <div>
                    <p className="my-5 font-light text-white">Contact Info</p>
                    <ul className="flex gap-4">
                      <li>+91 12345 67890 |</li>
                      <li> +91 12345 67890</li>
                    </ul>
                    <p>17 Princess Road, London, Greater London NW1 8JR, UK</p>
                    <div className="flex items-center gap-4 mt-5">
                      <MdFacebook className="text-2xl" />
                      <IoLogoInstagram className="text-2xl" />
                      <AiFillTwitterCircle className="text-2xl" />
                    </div>
                  </div>
                </div>
              </li>
            </ul>
            <ul className="flex flex-col mt-4 gap-11 md:mt-0 md:gap-12 md:flex-row">
              {footerList().map((section, index) => (
                <li key={index}>
                  <h3 className="mb-10 text-base font-bold uppercase">
                    {section.listItem}
                  </h3>
                  {Object.entries(section.items).map(([key, value]) => (
                    <div key={key} className="mb-5 text-sm font-light md:text-base">
                      {value}
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
      <div className="p-5 text-base font-light text-center text-white bg-red-500">
        ©Neostore - All Rights Reserved
      </div>
    </>
  );
};
