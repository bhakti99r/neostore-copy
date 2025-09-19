const Child = ({ onSendData }) => {
  const sendDataToParent = () => {
    const data = "Hello from child";
    onSendData(data); // Call the callback function with data
  };
  return (
    <>
      <div>
        <h2>Child Component</h2>
        <button onClick={sendDataToParent} className="btn">
          Send Data to Parent
        </button>
      </div>
    </>
  );
};
export default Child;
