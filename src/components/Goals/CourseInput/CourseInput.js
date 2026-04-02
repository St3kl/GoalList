// Import Modules

import React, {useState} from "react";
import Button from "../../UI/Button/Button";
import "./CourseInput.css";

// CReating Component
const CourseInput = props =>{
const [enteredValue, setEnteredValue] = useState("");

// Assigning input value to element
const goalInputChangeHandler = e => {
    setEnteredValue(e.target.value);
}

// Submit fomr values 
const formSubmitHandler = e =>{
    e.preventDeafault();
    props.onAddGoal(enteredValue)
};
 return (
    <form onSubmit={formSubmitHandler}>
       <div className="form_control">
         <label>Course Goal</label>
        <input type="text" onChange={goalInputChangeHandler}/>
       </div>
       <Button type="submit">Add Goal</Button>
    </form>
 )


};

export default CourseInput;