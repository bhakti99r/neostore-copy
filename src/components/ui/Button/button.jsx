import "./btn1.scss";

const Button = () => {
  return (
    <div className="btn-wrapper">
      <button className="btn primary">primary</button>
      <button className="btn secondary fw-bold">secondary</button>
      <div>text</div>
      <button className="btn danger">danger</button>
      <button className="btn info">info</button>
 
    </div>
  );
};


export default Button;
