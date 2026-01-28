import { useState } from "react"
import './Accordion.css'
function Accordion({accordionData}){
    const [activeIndex,setActiveIndex]=useState(null)
    const toggle=(idx)=>{
        setActiveIndex(activeIndex===idx?null:idx)

    }
    return(<div className="accord">
        {accordionData.map((item,idx)=>(<div className="box" key={`${item}+${idx}`}>
            <h3 className="header" onClick={()=>toggle(idx)}>{idx+1}.{item.title}</h3>
               {activeIndex===idx &&(<p className="content">{item.content}</p>)}
        </div>))}
    </div>)

}
export default Accordion