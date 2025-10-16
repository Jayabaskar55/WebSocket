import React, { useState, useEffect, useRef } from "react";

function Chat({ user }) {
  const [socket, setSocket] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const messagesEndRef = useRef(null);

  // WebSocket connection
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);

    ws.onopen = () => {
      console.log("Connected to WebSocket server");

      ws.send(
        JSON.stringify({
          type: "register",
          email: user.email,
          role: user.role,
        })
      );

      ws.send(JSON.stringify({ type: "getUsers", email: user.email }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "onlineUsers") setContacts(data.list);

      if (data.type === "message") {
        setMessages((prev) => [...prev, data]);
      }
    };

    ws.onclose = () => console.log("❌ Disconnected");

    return () => ws.close();
  }, [user.email, user.role]);

  // Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send message
  const sendMessage = () => {
    if (!input || !selectedContact) return;
    if (!socket || socket.readyState !== WebSocket.OPEN) return;

    socket.send(
      JSON.stringify({
        type: "message",
        from: user.email,
        to: selectedContact,
        message: input,
      })
    );
    setInput("");
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Contacts */}
      <div className="w-72 bg-white shadow m-4 rounded overflow-hidden">
        <div className="px-4 py-2 border-b font-bold">Contacts</div>
        <div className="divide-y">
          {contacts.map((c) => (
            <div
              key={c}
              className={`cursor-pointer px-4 py-2 hover:bg-gray-200 ${
                c === selectedContact ? "bg-gray-200 font-semibold" : ""
              }`}
              onClick={() => setSelectedContact(c)}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col m-4">
        <div className="flex-1 flex flex-col bg-white shadow rounded overflow-hidden">
          <div className="px-4 py-2 border-b font-bold">
            Chat with: {selectedContact || "Select a contact"}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {messages
              .filter(
                (m) =>
                  (m.from === user.email && m.to === selectedContact) ||
                  (m.from === selectedContact && m.to === user.email)
              )
              .map((m, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded max-w-xs break-words ${
                    m.from === user.email
                      ? "bg-blue-500 text-white self-end"
                      : "bg-gray-200 text-gray-800 self-start"
                  }`}
                >
                  <span className="font-semibold">{m.from}: </span>
                  {m.message}
                </div>
              ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex border-t p-2">
            <input
              type="text"
              className="flex-1 border rounded px-3 py-2 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              onClick={sendMessage}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
