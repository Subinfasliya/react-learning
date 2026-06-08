import React from "react";

const Children = React.memo(({handleClick}) =>{

    console.log("Child Rendering...");
    
    return(
        <>
        <h2>Child</h2>

        <button onClick={handleClick}>Click me</button>
        </>
    )
})

export default Children