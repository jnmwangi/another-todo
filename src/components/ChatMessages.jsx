import {
  messages,
  participants,
  checkNewMessages
} from "../util/chat";
import ChatMessage from "./ChatMessage";

export default function ChatMessages(props) {

  const {
    messages,
    onProfileClick,
    onReadMessage
  } = props

  function openProfile() {
    console.log("profile")
  }

  return (
    <ul>
      {messages.map(message => (
        <ChatMessage message={message}
          onProfileClick={onProfileClick}
          onReadMessage={onReadMessage}
        />
      ))}
    </ul>
  );

}
