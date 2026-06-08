import { useState } from "react"
import Child from "./Child"

const Parent = () => {

    const [count,setCount] = useState(0)

    return(
        <>
        <h2>Parent</h2>

        <h2>Count : {count}</h2>

        <button onClick={()=> setCount(count + 1)}>Increment</button>

        <Child />
        </>
    )
}
export default Parent