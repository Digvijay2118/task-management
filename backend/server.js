import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { Server } from "socket.io";
import http from "http";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Api is running ");
});

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/taskmanager");
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  };
}

connectDB();
//


const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const users = {};

io.on("connection", (socket) => {
  console.log("USer Connected:", socket.id);

  socket.on("register", (userId) => {
    users[userId] = socket.id;
  });
  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

app.use((req, res, next) => {
  req.io = io;
  req.users = users;
  next();
});

app.use("/api/tasks", taskRoutes);

server.listen(5000, () => {
  console.log("Server is running on port 5000");
});
