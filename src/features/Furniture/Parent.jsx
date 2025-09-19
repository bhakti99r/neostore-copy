import { useState } from "react";
import Child from "./components/child";

const Parent = () => {
  const [dataFromChild, setDataFromChild] = useState(null);
  const handleChildData = (data) => {
    setDataFromChild(data);
    console.log("Data received from child:", data);
  };

  return (
    <>
      <div>
        <h1>Parent Component</h1>
        {dataFromChild && <p>Data from child: {dataFromChild}</p>}
        <Child onSendData={handleChildData} />
      </div>
    </>
  );
};

export default Parent;
