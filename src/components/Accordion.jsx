import React, { useState } from 'react'
import accordionData from './accordion/data.js'


const Accordion = () => {
    const[selected,setSelected]=useState(null);
    const[enablemulti,setEnablemulti]=useState(false);
  const[multiselect,setMultiselect]=useState([]);

function handleSingleSelection(id){
// console.log(id);
setSelected(id == selected ? null : id);


}
function handlemultiseletion(id){
    

}

  return (
    <div className='wrapper'>
        <button onClick={()=>setEnablemulti(!enablemulti)}>Enable multi Selection</button>

        <div className="accordion">

            {
accordionData && accordionData.length>0 ? 

accordionData.map((item)=>{

    return(
<div className="box" key={item.id}>
<div className="title" onClick={()=>handleSingleSelection(item.id)}>

    <h3>{item.question}</h3>
<span>+</span>
</div>
{
    selected==item.id ?
    <div>{item.answer}</div> : null
}

</div>


    )

}): <h1>No data Found </h1>
 
 
 }
        </div>


    </div>
  )
}

export default Accordion