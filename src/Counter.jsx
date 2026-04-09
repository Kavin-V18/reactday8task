import { useState } from "react"


const Counter=()=>{
       
       const [count,setCount]=useState(0) 

        const incrementdouble=()=>{
               setCount(prev=> prev+2 )
           }

           const increment=()=>{
               setCount(count=> count+1)
           }
           



        return(
            <>
                <h1>count: {count}</h1>
               <button onClick={increment}>Increase</button>
               <button onClick={incrementdouble}>Increase twice</button>
             </>
        )
 }

 export default Counter
