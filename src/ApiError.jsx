import React, { useState, useEffect } from 'react';

function ApiError() {
  const [data, setData] = useState([]);

  const [error, setError] = useState("");

  console.log(error)


   const fetchData =() => {
          const response = fetch('https://jsonplaceholder.typicode/userhgbfhgfhgs').then(data=> console.log(data)).then(data=>{
                setData(data)   
          }).catch(e=> {console.log(e)
            setError(e)
          }) 
          console.log(response)
      };
    useEffect(() => {
    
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

export default ApiError;
