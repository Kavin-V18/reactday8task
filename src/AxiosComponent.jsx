import React, { useState, useEffect } from 'react';
import axios from 'axios';


function AxiosComponent() {
  const [data, setData] = useState([]);

  const [error, setError] = useState(null);

  useEffect(() => {
   
    const fetchData = async () => {
      try {
  
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
           console.log(response)
        // if (!response.ok) {
        //   throw new Error(`HTTP error! status: ${response.status}`);
        // }
        
        // const result = await response;
        setData(response.data);
        console.log("data:",data);
        
      } catch (err) {

          console.log(err)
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

export default AxiosComponent;
