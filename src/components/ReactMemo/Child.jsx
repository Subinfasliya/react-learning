import React from "react";

const Child = React.memo(() =>{

    console.log("Child Rendering...");
    

    return(
        <>
        <h2>Child</h2>
        </>
    )
})

export default Child