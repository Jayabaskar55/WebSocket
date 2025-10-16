import React, { useState } from "react";
import Login from "./components/Login";
import Chat from "./components/Chat";
import './App.css';


function App() {
  const [user, setUser] = useState(null); // { email, role }

  return (
    <div>
      {!user ? <Login onLogin={setUser} /> : <Chat user={user} />}
    </div>
  );
}

export default App;