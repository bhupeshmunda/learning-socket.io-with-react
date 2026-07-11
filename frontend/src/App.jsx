import { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3000");

function App() {
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");

  useEffect(() => {
    socket.on("message", (message) => {
      setMessages((prevMessages) => {
        return [...prevMessages, message];
      });
    });

    return () => {
      socket.off("message");
    };

  }, []);

  const sendMessage = () => {
    if(messageInput.trim()!==""){
      socket.emit("message", messageInput);
      setMessageInput("");
    }
  }

  return (
    <>
      <h1>Simple Chat App</h1>

      <input
        type="text"
        value={messageInput}
        placeholder="Type your message"
        onChange={(e) => setMessageInput(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>

      {/* rendering messages */}
      <section>
        {messages.map((message, index)=>(
          <div key={index}>{message}</div>
        ))}
      </section>
      
    </>
  );
}

export default App;
