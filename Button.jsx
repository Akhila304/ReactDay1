import React from 'react'


function Button(){
    function handleClick(){
        alert("Form submitted");
        console.log("Submitted Successfully");

    }

    return <button onClick={handleClick}>Submit</button>
}

export default Button;