import ReactSlick from "react-slick";
import { PrimaryBtn } from "../../../components/ui/Button";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./slider.scss";
// import { MdKeyboardArrowRight } from "react-icons/md";
// import { MdKeyboardArrowLeft } from "react-icons/md";

export const Slider = () => {
  const settings = {
    dots: false,
    infinite: true,
    arrows: true,
    // autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // prevArrow: <MdKeyboardArrowLeft />,
    // nextArrow: <MdKeyboardArrowRight />,
  };

  const slides = [
    {
      title: (
        <>
          {" "}
          Furniture
          <br />
          2022
        </>
      ),
      desc: "NEW ARRIVALS",
      heading: (
        <>
          {" "}
          Spring <br /> Collection
        </>
      ),
    },
    {
      title: (
        <>
          Furniture
          <br />
          2022
        </>
      ),
      desc: "NEW ARRIVALS",
      heading: (
        <>
          {" "}
          Spring <br /> Collection
        </>
      ),
    },
  ];

  return (
    <div className="slider-container">
      <ReactSlick {...settings}>
        {slides.map((slide, index) => (
          <div
            className="object-contain w-full h-full bg-right bg-no-repeat 
            bg-cover slider-content bg-[url('../../assets/images/homepage/home-springcollection.svg')] py-[110px]"
            key={index}
          >
            <div className="container">
              <h3
                className="relative mb-5 text-[40px] font-light 
                slider-title text-black-900 leading-[1.2] ps-[1.5rem]
                before:absolute before:bg-black before:w-[4px] before:h-[90px] before:left-0 before:top-0"
              >
                {slide.title}
              </h3>
              <p className="mb-10 text-3xl font-bold text-black-900">
                {slide.desc}
              </p>
              <div className="mb-10 text-[65px] font-light uppercase slider-heading text-black-900 leading-[1.2]">
                {slide.heading}
              </div>
              <PrimaryBtn text="Shop now" className="max-w-[145px]" />
            </div>
          </div>
        ))}
      </ReactSlick>
    </div>
  );
};
