import React,{useState} from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import '../App.css'



function Todo({todo, onDeleteTodo, onUpdateTodo}) {

    const{id,content} = todo;
    const [editable, setEditable] = useState(false);
    const [newContent, setNewContent] = useState(content);

const updateTodo = () =>{
  const request = {
    id: id,
    content: newContent
  };
  onUpdateTodo(request);
  setEditable(false)
}
  return (
    <div style={{display:"flex",flexDirection:"row",alignItems:"center",justifyContent:"space-between",border:"1px solid lightgray",padding:"10px",marginTop:"10px"}}>
        <div>
            {
              editable ? <input className="todo-input" type="text" value={newContent} onChange={(e) => setNewContent(e.target.value)} /> : content 
            }
        </div>
        <div >
          <IoIosRemoveCircle onClick={() => onDeleteTodo(id)} className="todo-icons" />
           {
             editable ? <FaCheck className="todo-icons" onClick={() => updateTodo() }/> : <FaEdit className="todo-icons" onClick={() => setEditable(true)}/>
           }
            

        </div>
    </div>
  )
}

export default Todo