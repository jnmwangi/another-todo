import React from 'react'

export default function ChatMessage({
    message,
    onProfileClick,
    onReadMessage
}) {

    function handleClick() {
        onProfileClick(message.sender)
    }

    function handleRead(){
        onReadMessage(message.id)
    }

    return (
        <li>
            status: {message.status}
            <button type='button' onClick={handleRead}>Mark as read</button>
            <p>{message.content}</p>
            {/* <img src="" /> */}
            <a href="#" onClick={handleClick} ><small>{message.sender}</small></a>

        </li>
    )
}
