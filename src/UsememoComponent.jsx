import React, { useState, useMemo } from 'react';

 export function UsememoComponent() {
  const [number, setNumber] = useState(1);
  const [inc, setInc] = useState(0);

  const factorial = useMemo(() => {
    console.log('Calculating factorial...');
    return calculateFactorial(number);
  }, [number]); 

  return (
    <div>
      <input 
        type="number"  
        value={number} 
        onChange={(e) => setNumber(Number(e.target.value))} 
      />
      <p>Factorial: {factorial}</p>
      
      <button onClick={() => setInc(i => i + 1)}>Re-render Count: {inc}</button>
    </div>
  );
}

function calculateFactorial(n) {
  return n <= 0 ? 1 : n * calculateFactorial(n - 1);
}
