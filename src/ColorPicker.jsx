import React,{useState} from 'react';

const ColorPicker = () => {

    const[color,setColor]=useState("#FFFFFF");
    function handleColorChange(event){

        setColor(event.target.value);

    }


  return(

  
  <div className='color-picker-container'>

    <h1>ColorPicker</h1>
    <div className='color-display' style={{backgroundColor:color}}>Selected Color:{color}</div>
    <label>Selecte a Color:</label>
    <input type="color" value={color} onChange={handleColorChange} />
    </div>

)


}

export default ColorPicker