import React, { useState, useEffect } from 'react';

function Asyncawait() {
  const [data, setData] = useState([]);

  const [error, setError] = useState(null);

  useEffect(() => {
   
    const fetchData = async () => {
      try {
  
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } 
    };

    fetchData();
  }, []); 

  if (error) return <p>Something went wrong... check url</p>;

  return (
    <ul>
      {data.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default Asyncawait;
