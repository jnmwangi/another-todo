import { useState } from "react";
import { Link } from "react-router-dom";

export default function TodoItems() {

  const [todos, setTodos] = useState([
    "Tracking bugs"
  ]);
  const [todoText, setTodoText] = useState("");
  const [selectedIndex, setSelectedIndex] = useState();

  function handleClick(){
    
    if(selectedIndex === undefined){ // We are adding
      setTodos([todoText, ...todos]);      
    }
    else{
      todos[selectedIndex] = todoText;
      // setTodos([...todos]);
      setSelectedIndex(undefined);
    }
    
    setTodoText("");
  }

  function handleInputChange(evt){
    setTodoText(evt.target.value);
  }

  function handleEdit(index){
    const content = todos[index]
    setTodoText(content);
    setSelectedIndex(index);
  }

  function handleStart(){

  }

  return (<>
    <ul>
      {todos.map((todo, i) => <li key={`todo-${i}`}>
        <Link to={`/todo/${i}`}>{todo}</Link>
        <button onClick={()=>handleEdit(i)}>Edit</button>
        {/* <button onClick={handleStart}>Start</button> */}
      </li>)}
    </ul>

    <input type='text' value={todoText} onChange={handleInputChange} />
    <button onClick={handleClick}>
      { selectedIndex === undefined ? "Add" : "Edit" } Todo
    </button>
  </>);

}