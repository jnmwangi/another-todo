import { useState } from 'react';
import './App.css';
import MessagerForm from './components/MessagerForm';
import ChatHeader from './components/ChatHeader/ChatHeader';
import ChatMessages from './components/ChatMessages';
import { useRef } from 'react';

/* function App() {

  const [messages, setMessages] = useState([
    {
      sender: "Julius",
      content: "Hi this is Julius",
      status: "unread",
      id: 1
    },

    {
      sender: "Mary",
      content: "Hi Julius how can I help you",
      status: "unread",
      id: 2
    }
  ]);

  // Side effect

  //Callback
  function viewProfile(which) {
    console.log("which from App.jsx", which)
  }

  function readMessage(id) {

    const i = messages.findIndex(message => message.id === id);
    messages[i].status = "read";
    setMessages([...messages]);
    
  }

  return (
    <>
      <ChatHeader />
      <ChatMessages
        messages={messages}
        onProfileClick={viewProfile}
        onReadMessage={readMessage}
      />

      <MessagerForm>
        <button>Emoji</button>
      </MessagerForm>

    </>
  )
} */

function App() {

  const [todos, setTodos] = useState([]);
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

  return (<>
    <ul>
      {todos.map((todo, i) => <li key={`todo-${i}`}>
        {todo}
        <button onClick={()=>handleEdit(i)}>Edit</button>
      </li>)}
    </ul>

    <input type='text' value={todoText} onChange={handleInputChange} />
    <button onClick={handleClick}>
      { selectedIndex === undefined ? "Add" : "Edit" } Todo
    </button>
  </>);
}

export default App


