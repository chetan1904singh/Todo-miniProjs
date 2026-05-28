import React from 'react'
import { useState } from 'react';

const Todo = () => {
  const [tasks,setTasks]=useState(["Eat","Gym"]); //to set array
  const [newTask,setNewTask]=useState(""); // to gethold of newtask

  function handleChange(event){
    setNewTask(event.target.value)

  }
  function addTask(){
       if(newTask.trim()!==""){
        setTasks(t=>[...t,newTask]);
       setNewTask("");
       }
}
  
function deleteTask(index){
    const newarr=tasks.filter((task,idx)=>idx!==index);
    setTasks(newarr)
}

  function moveTaskUp(index){
       if(index>0){
        const newarr=[...tasks];
        [newarr[index],newarr[index-1]]=[newarr[index-1],newarr[index]];
        setTasks(newarr);
       }
  }
  
  function moveTaskDown(index){
    if(index<tasks.length-1){
        const newarr=[...tasks];
        [newarr[index],newarr[index+1]]=[newarr[index+1],newarr[index]];
        setTasks(newarr);
       }
    
  }

  return (
    <div className='to-do-list'>
  
  <h1>To-Do-List</h1>
   
   <input type="text" 
   placeholder="Enter some task" 
   value={newTask} 
   onChange={handleChange} />
   <button className='add-button' onClick={addTask}><h3>+</h3></button>
   <ol>
    {tasks.map((task,index)=>
    <li key={index}>
      <span className='text'>{task}</span>
      <button className='delete-button' onClick={()=>deleteTask(index)}>❌</button>
      <button className='up-button' onClick={()=>moveTaskUp(index)}>👆</button>
      <button className='down-button' onClick={()=>moveTaskDown(index)}>👇</button>
    </li>)}
   </ol>
    </div>
  )
}

export default Todo;