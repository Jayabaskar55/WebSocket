const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

const clients = new Map(); // email → { socket, role }

console.log("✅ WebSocket server running on ws://localhost:8080");

wss.on("connection", (socket) => {
  console.log("🟢 New connection established");

  socket.on("message", (msg) => {
    try {
      const data = JSON.parse(msg);

      // 1️⃣ Register user/admin
      if (data.type === "register") {
        clients.set(data.email, { socket, role: data.role });
        console.log(`✅ Registered: ${data.email} as ${data.role}`);
        sendOnlineList();
      }

      // 2️⃣ Send message
      else if (data.type === "message") {
        const { from, to, message } = data;
        const sender = clients.get(from);
        const receiver = clients.get(to);

        if (!sender || !receiver) return;

        // 2a. Send message to receiver
        if (receiver.socket.readyState === WebSocket.OPEN) {
          receiver.socket.send(
            JSON.stringify({
              type: "message",
              from,
              to,
              message,
              timestamp: new Date(),
            })
          );
        }

        // 2b. Echo back to sender
        if (sender.socket.readyState === WebSocket.OPEN) {
          sender.socket.send(
            JSON.stringify({
              type: "message",
              from,
              to,
              message,
              timestamp: new Date(),
            })
          );
        }
      }

      // 3️⃣ Send filtered online list
      else if (data.type === "getUsers") {
        const sender = clients.get(data.email);
        if (!sender) return;

        // List all other connected users except self
        const list = Array.from(clients.entries())
          .filter(([email]) => email !== data.email)
          .map(([email]) => email);

        socket.send(JSON.stringify({ type: "onlineUsers", list }));
      }
    } catch (err) {
      console.error("❌ Invalid message:", err.message);
    }
  });

  // 4️⃣ Handle disconnection
  socket.on("close", () => {
    for (let [email, info] of clients.entries()) {
      if (info.socket === socket) {
        clients.delete(email);
        console.log(`Disconnected: ${email}`);
        sendOnlineList();
        break;
      }
    }
  });
});

// Helper: send updated online list to all clients
function sendOnlineList() {
  clients.forEach((client, email) => {
    const list = Array.from(clients.entries())
      .filter(([e]) => e !== email)
      .map(([e]) => e);

    if (client.socket.readyState === WebSocket.OPEN) {
      client.socket.send(JSON.stringify({ type: "onlineUsers", list }));
    }
  });
}
