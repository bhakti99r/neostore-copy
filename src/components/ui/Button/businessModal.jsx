
import "./businessmodal.scss"

const BusinessModal = () => {
  return (
    <div className="businessmodal">
    <h5 className="title">
        Business Modal
    </h5>
      <ul className="businessmodal-box">
        <li data-index="1">
            Food and Beverage
        </li>
        <li data-index="2">
            Food
        </li>
        <li data-index="3" className="">
            Food Techqw
        </li>
        <li data-index="4" className="">
            Food Techddddww
        </li>
        {/* <li className="">
            Food Techdwwwweew
        </li>
        <li className="">
            Food Techddddww
        </li>
        <li className="">
            Food Techdwwwweew
        </li>
        <li className="">
            Food Techddddww
        </li>
        <li className="">
            Food Techdwwwweew
        </li>
        <li className="">
            Food Tech
        </li> */}
        <li className="active">
            Food delivery
        </li>
      </ul>
      <br/>
      <ul className="businessmodal-box">
        <li>
            Food and Beverage
        </li>
        <li>
            Food
        </li>
        <li className="">
            Food Tech
        </li>
        <li className="">
            Restaurant discovery
        </li>
        <li className="active">
            booking and Deals Provider
        </li>
      </ul>
      <br/>
      <ul className="businessmodal-box">
        <li>
            Food and Beverage
        </li>
        <li>
            Food
        </li>
        <li className="">
            Food Tech
        </li>
        <li  className="active">
            Restaurant discovery
        </li>
       
      </ul>

      <br/>

      <ul className="businessmodal-box">
        <li>
            Food and Beverage
        </li>
        <li>
            Food
        </li>
        <li className="">
            Food Tech
        </li>
        <li className="">
            Restaurant discovery
        </li>
        <li className="active">
            booking and Deals Provider
        </li>
      </ul>
    </div>
  )
}

export default BusinessModal
