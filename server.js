const WebSocket = require("ws");

const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

console.log("Chat server running on port", PORT);

wss.on("connection", ws => {
    console.log("Client connected");

    ws.on("message", msg => {
        console.log("Received:", msg.toString());

        // broadcast to all clients
        for (const client of wss.clients) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(msg.toString());
            }
        }
    });

    ws.on("close", () => {
        console.log("Client disconnected");
    });
});
