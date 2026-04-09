import { useEffect,useState } from "react"
 

const UseeffectCounter=()=>{

    const [count,setCount]=useState(0) 
    
       

        useEffect(()=>{
              console.log("count updated")
        },[count])
    
               const increment=()=>{
                   setCount(count=> count+1)
               }
               
    
    
    
            return(     
                <>
                    <h1>count: {count}</h1>
                   <button onClick={increment}>Increase</button>
                 </>
            )
           
}

export default UseeffectCounter