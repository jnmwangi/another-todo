
import { BrowserRouter, Route, Routes } from "react-router-dom";
import TodoItems from "./views/TodoItems";
import TodoItem from "./views/TodoItem";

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
  return (<>
    <BrowserRouter>
      <Routes>
        <Route path="/" exact element={<TodoItems />} />
        <Route path="/todo/:index" element={<TodoItem />} />
      </Routes>
    </BrowserRouter>
  </>);
}



export default App


