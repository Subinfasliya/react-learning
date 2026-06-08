import { useCallback, useState } from "react"
import Children from "./Children"


const Parent = () => {

    const [count,setCount] = useState(0)


    const handleClick = useCallback(() =>{
        console.log("Button clicked");
    },[])

    return(
        <>
        <h2>Parent</h2>

        <h2>Count : {count}</h2>

        <button onClick={()=> setCount(count + 1)}>Increment</button>

       <Children handleClick={handleClick} />
        </>
    )
}
export default Parent