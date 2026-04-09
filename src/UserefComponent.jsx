  import { useState,useEffect,useRef } from "react";


function UserefComponent() {
  const [count, setCount] = useState(0);
  const previousCount = useRef(0);

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  
           const increment=()=>{
               setCount(count=> count+1)
           }

  return (
    <>
          <button onClick={ increment}> Increase</button>
      <h2>Current count: {count}</h2>
      <h2>Previous count: {previousCount.current}</h2>
    </>
  );
}
export default UserefComponent