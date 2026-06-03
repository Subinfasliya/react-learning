import { useSelector } from "react-redux"

const Counter = () => {

    const count = useSelector(
        (state) => state.counter.value
    )


    return(
        <>
         <h2>Counter Value : {count}</h2>
        </>
    )
}
export default Counter