import React from 'react'
import { useState } from 'react'

const Component = () => {
   
      const [fruits,setFruits]=useState(["apple","banana","orange"]);
            function handleAdd(){
                const food=document.getElementById("foodname").value;
                setFruits(f=>[...f,food]);
            }
            function handleDelete(index){
                setFruits(fruits.filter((ele,i)=> i!==index));
            }
    return (
    <div>
        <h1>List of Fruits</h1>
        <ul>
            {fruits.map((food,index)=><li key={index} onClick={()=>handleDelete(index)}>{food}</li>)}
        </ul>
       <input type="text" id="foodname"/>
       <button onClick={handleAdd}>Add Fruit</button>
      
    </div>
  )
}

export default Component