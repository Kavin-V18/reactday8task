import React, { useState, useEffect } from 'react';

const TimerCounter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
   
    const timerId = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);


    return () => {
      clearInterval(timerId);
      console.log("Timer stopped on unmount");
    };
  }, []); 

  return <div>Count: {count}</div>;
};

export default TimerCounter;
