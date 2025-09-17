import { useState } from 'react'
import './App.css'



function App() {

  const [todo, setTodo] = useState([]);
  const [userInput, setUserInput] = useState('');

  const AddItem = ()=>{
    if(userInput==="") {
      alert("Input cannot be empty")
    } 
      else{
        setTodo([...todo,userInput]);
    setUserInput("")
    }

  }

  const DeleteItem=(index)=>{
    console.log(index);
    
    const deletedTask = todo.filter((item)=>item[index]===index)
    console.log(deletedTask);
    
  }
  
  
  return (
    <>
    <h2>ToDo App</h2>

    <input type="text" value={userInput} placeholder='Enter any task' onChange={(e)=>setUserInput(e.target.value)} />
    <button onClick={AddItem}>
      Add
    </button>

    <ul>
      {
        todo?.map((item,index)=>(
          <li key={index}>
            {item}
            <button>Edit</button>
            <button onClick={()=>DeleteItem(index)}>X</button>
          </li>
        
        ))
      }
    </ul>


    </>
  )
}

export default App