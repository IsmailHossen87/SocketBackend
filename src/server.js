import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
app.use(cors());

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173"
  },
});

io.on("connection", (socket) => {
  console.log(" User connected:", socket.id);

  socket.on("send_message", (data) => {
    console.log(" Received message:", data);
    io.emit("Receive_message", data); 
  });

  socket.on("disconnect", () => {
    console.log(" User disconnected:", socket.id);
  });
});

httpServer.listen(5000, () => console.log("🚀 Server running on port 5000"));
