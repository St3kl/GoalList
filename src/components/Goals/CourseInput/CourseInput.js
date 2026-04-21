// Import Modules

import React, {useState} from "react";
import Button from "../../UI/Button/Button";
import "./CourseInput.css";

// CReating Component
const CourseInput = props =>{
const [enteredValue, setEnteredValue] = useState("");
const [isValid, setIsValid]  = useState(true)

// Assigning input value to element
const goalInputChangeHandler = e => {
    if(e.target.value.trim().length > 0){
        setIsValid(true);
    }
    setEnteredValue(e.target.value);
}

// Submit fomr values 
const formSubmitHandler = e =>{
    e.preventDeafault();
    if(enteredValue.trim().length === 0){
        setIsValid(false);
        return;
    }
    props.onAddGoal(enteredValue)
};
 return (
    <form onSubmit={formSubmitHandler}>
       <div className={`form_control ${!isValid ? 'invalid': ''}`}>
         <label >Course Goal</label>
        <input  type="text" onChange={goalInputChangeHandler}/>
       </div>
       <Button type="submit">Add Goal</Button>
    </form>
 )


};

export default CourseInput;