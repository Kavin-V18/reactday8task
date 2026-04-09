import React, { useState, useCallback } from 'react';




const ParentComponent = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const handleIncrement = useCallback(() => {
    setCount(c => c + 1);
  }, []); 

  return (
    <div>
      <h1>Count: {count}</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type something..." />
      <ChildComponent onButtonClick={handleIncrement} />
    </div>
  );
};

export default ParentComponent;


const ChildComponent = React.memo(({ onButtonClick }) => {
  console.log("Child Component Rendered");
  return <button onClick={onButtonClick}>Increment</button>;
});