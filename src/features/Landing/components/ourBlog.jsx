import { Link } from "react-router-dom";
import { SectionTitle } from "../../../shared/components/sectionTitle/sectionTitle";
import bedroomChair from "../../../assets/images/homepage/bedroom-chair.svg";
import furniture from "../../../assets/images/homepage/furniture1.svg";
import dinningChair from "../../../assets/images/homepage/dinning-chair.svg";

const OurBlog = () => {
  // const { productState } = prop;
  // console.log("productState",productState);

  const today = new Date();

  // Get the day and month
  const monthNames = [
    "Jan",
    "Feb",
    "March",
    "April",
    "May",
    "June",
    "July",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthName = monthNames[today.getMonth()];
  const day = today.getDate(); // Day of the month

  const blogData = [
    {
      image: bedroomChair,
      category: "Bedroom CHAIR ",
      title: "Perfect Bedroom Corner Chair ",
      description: "An accent chair is a great focal point, adds contrast, and complements the room’s decor. ",
      thumbnail: "",
    },
    {
      image: furniture,
      category: "FURNITURE",
      title: "A Beautiful Sunday Morning",
      description: "Color sets the tone for any space and dramatically impacts the room’s atmosphere.",
      thumbnail: "",
    },
    {
      image: dinningChair,
      category: "DINING CHAIR",
      title: "Maximalism Design Style",
      description: "A maximalist space is interesting to look at. Contrast and color are everything. ",
      thumbnail: "",
    },
  ];

  return (
    <div className="container">
      <SectionTitle
        title={"From Our Blog"}
        subtitle={
          "See how our customers have styled davici products in their home"
        }
      />
      <div className="flex gap-7">
        {blogData.length > 0
          ? blogData.map((item, index) => (
              <div key={index} className="ourblog-box">
                <div className="ourblog-img-wrapper">
                  <img src={item.image} className="w-max ourblog-img" />
                  <div className="px-5 py-1 bg-white w-max leading-0 date-month">
                    <span className="pb-[5px] text-2xl leading-2">
                      {day}
                    </span>
                    <br />
                    <span className="text-xl border-t leading-0">{monthName}</span>
                  </div>
                </div>
                <p className="m-5 text-sm uppercase text-red">
                  {item.category}
                </p>
                <p className="pb-5 text-2xl border-b border-gray-400 text-black-800">
                  {item.title}{" "}
                </p>
                <div className="p-5">
                  <p className="m-5 text-base text-black">{item.description}</p>
                  <Link
                    to={item.thumbnail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-gray-300 underline"
                  >
                    READ MORE
                  </Link>
                </div>
              </div>
            ))
          : ""}
      </div>
    </div>
  );
};

export default OurBlog;
