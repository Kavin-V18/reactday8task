import React, { useState, useEffect } from 'react';

function Loadingstate() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
  
    const fetchData =() => {
    
        setLoading(true);  
      const response = fetch('https://jsonplaceholder.typicode.com/users').then(data=> data.json()).then(data=>{
              setData(data)
        }).catch(err=> console.log(err))
        setLoading(false);
      
    };

    fetchData();
  }, []); 

  if (loading) return <p>Loading...</p>; 

  return (
    <ul>
      {data.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default Loadingstate;
