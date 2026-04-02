import React, {useState} from 'react';
import './App.css';

import CourseGoalList from "./components/Goals/CourseGoalList/CourseGoalList";
import CourseImput from "./components/Goals/CourseInput/CourseInput"



function App() {

const [courseGoals, setCourseGoals] = useState(
  [
    {text: "Do all Exercises!", id: "g1"},
    {text: "Do all Exercises!", id: "g2"},
  ]
);

const addGoalHandler = enteredText =>{
  setCourseGoals(prevGoal =>{
    const updatedGoals = [...prevGoal];
    updatedGoals.unshift({text: enteredText, id: Math.random().toString()});
    return updatedGoals
  });
};

const deleteHandler = goalId => {
  setCourseGoals(prevGoals=>{
    const updatedGoals = prevGoals.filter(goal => goal.id !== goalId);
    return updatedGoals;
  })
};

let content = (
  <p style={{textAlign: "center"}}>No goals found. Maybe add one</p>
);

if(courseGoals.length > 0){
  content =(<CourseGoalList items={courseGoals} onDeleteItem={deleteHandler}/>)
}



  return (
    <div className="App">
     <section id='goal_form'>
      <CourseImput onAddGoal={addGoalHandler}/>
     </section>
     <section id='goal'>
      {content}
     </section>
    </div>
  );
}

export default App;
