import 'dotenv/config'
import http from 'http'
import ConnectDb from "./db/index.js";
import { Server } from 'socket.io'
import { app } from './app.js'

const PORT = process.env.PORT || 8000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: { 
    origin: process.env.CORS_ORIGIN,
    credentials: true
  }
});

console.log("CORS_ORIGIN from env:", process.env.CORS_ORIGIN);

io.on('connection', (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("message", (message) => {
    console.log("message received :", message)
    io.emit("message", message)
  })

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
})




ConnectDb().then(() => {
  server.listen(PORT, () => {
    console.log(`SERVEr socket IS RUNNING AT PORT ${PORT}`);
  });
});