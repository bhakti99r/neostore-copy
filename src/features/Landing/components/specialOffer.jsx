import woodenChair from "../../../assets/images/homepage/woodenChair.svg";
import whiteWooden from "../../../assets/images/homepage/white-woodenC.svg";
import blackC from "../../../assets/images/homepage/black-C.svg";
import { CountDownTimer } from "../../../shared/components/countDownTimer";

const SpecialOffer = (days) => {
  // const targetDate=new Date();
  // targetDate.setDate(targetDate.getDate()+3);
  // targetDate.setHours(targetDate.getHours()+5);
  // targetDate.setMinutes(targetDate.getMinutes()+26);
  // // targetDate.setSeconds(targetDate.getSeconds() + 10);

  const offerData = [
    {
      title: "White Wooden Chair",
      value: "₹1200.00",
      img: woodenChair,
    },
    {
      title: "White Wooden Chair",
      value: "₹1200.00",
      img: whiteWooden,
    },
    {
      title: "White Wooden Chair",
      value: "₹1200.00",
      img: blackC,
    },
  ];

  return (
    <div className="container">
      <div className="relative mt-20 special-offer">
        <div className="flex items-center gap-5 px-3 special-offer-timer-wrapper">
          <p className="text-3xl uppercase text-black-800">special offer</p>
          <div className="p-5 text-xl text-white bg-red-500 rounded-md w-max">
            <CountDownTimer days={5} />
            {/* end in <span>2d</span> : <span>5h</span>:<span>26m</span> : <span>2s</span> */}
          </div>
        </div>

        <div className="p-20">
          <ul className="flex items-center justify-between gap-5">
            {offerData.map((item, index) => (
              <li key={index}>
                <p className="mb-2 text-xl font-medium text-xxl text-black-600">
                  {item.title}
                </p>
                <p className="mb-4 text-xl text-red-500 text-xxl font-meduim text-500">
                  {item.value}
                </p>
                <img src={item.img} alt="specialimg" className="specialimg" />

                <div>
                  <p className="text-base font-medium text-black-600">
                    Available :<span></span>
                  </p>
                  <div></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SpecialOffer;
