import React, {useState} from 'react'

const ColourPicker = () => {
    const [color,setColor]=useState();
  
    function handleChange(event){
            setColor(event.target.value);
    }
            return (
    <div className='container'>
        <h1>Colour Picker</h1>
        <div className='box' style={{backgroundColor:color}}>
          <p>Selected Color: {color}</p>
        </div>
          <label >Select Color</label>   
          <input type='color' onChange={handleChange} />     
    </div>
  )
}


export default ColourPicker;