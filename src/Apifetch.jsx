import React, { useState, useEffect } from 'react';

export  function UserList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData =() => {
        const response = fetch('https://jsonplaceholder.typicode.com/users').then(data=> data.json()).then(data=>{
              setData(data)
        }).catch(err=> console.log(err))
      
    };

    fetchData();
  }, []); 

  return (
    <ul>
      {data.map(user => (
        <li key={user.id}>{user.name} --- {user.email}</li>
      ))}
    </ul>
  );
}
