import { BsThreeDotsVertical } from "react-icons/bs";
import { GoArrowSwitch } from "react-icons/go";
import { RiDeleteBin6Line } from "react-icons/ri";

const Rating = () => {
  return (
    <>
      <div className="wrap">
      <div className="blue" />
      <div className="blue" />
      <div className="blue" />
      <div className="blue" />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div className="innertext">
        <span>7/10</span><br />
        <span>Company Score</span>
      </div>
    </div>
      <div className="wrapper-ul">
        <ul className="parent-ul">
          <li>
            <div>where</div>
            <ul className="child-ul">
              <li></li>
              <li>Company Type</li>
              <li>In</li>
              <li>
                <button className="">Public Company</button>
              </li>
              <li>
                <div>
                  <input
                    type="checkbox"
                    className="toggle-switch"
                    id="switch"
                  />
                  <label htmlFor="switch" className="toggle-switch-label" />
                </div>
                <RiDeleteBin6Line />
                <BsThreeDotsVertical />
              </li>
            </ul>
          </li>
          <li>
            <div>And <GoArrowSwitch /></div>
            <ul className="child-ul">
              <li></li>
              <li>Company Type</li>
              <li>In</li>
              <li>
                <button className="">Public Company</button>
              </li>
              <li>
                <div className="leading-none">
                  <input
                    type="checkbox"
                    className="toggle-switch"
                    id="switch"
                  />
                  <label htmlFor="switch" className="toggle-switch-label" />
                </div>
                <RiDeleteBin6Line />
                <BsThreeDotsVertical />
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Rating;
