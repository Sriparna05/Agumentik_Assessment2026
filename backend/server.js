require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

app.use(cors());
app.use(express.json());
app.set("io", io); // Make io accessible in routes

// Socket.io Real-time setup
io.on("connection", (socket) => {
  socket.on("joinRoom", (userId) => {
    socket.join(userId); // Users only get updates for their own tasks
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

server.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`),
);
