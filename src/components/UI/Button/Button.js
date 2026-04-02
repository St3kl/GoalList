// Import components 
import React from "react";

import "./Button.css";


// Creating Button component
const Button = props =>{
    return (
        <button type={props.type}  className="button" onClick={props.onClick}>
            {props.children}
        </button>
    )
};

export default Button;