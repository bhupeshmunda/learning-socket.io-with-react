import express from "express"
import {createServer} from "http"
import { Server } from "socket.io"
import cors from "cors"

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ['GET', "POST"]
    }
});


// MIDDLEWARE
app.use(cors());


// socket.io stuff
io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("message", (message) => {
    console.log("Message received:", message);
    io.emit("message", message);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected");
  });
});


const PORT = 3000;
server.listen(PORT, ()=>{
    console.log(`Server id listning on port: ${PORT}`)
})