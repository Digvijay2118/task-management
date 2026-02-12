import express from "express";
import Task from "../models/Task.js";
import User from "../models/User.js";
import mongoose from "mongoose";

const router = express.Router();

router.post("/", async (req, res) => {
  const { title, description, assignTo, assignedBy } = req.body;


  const task = await Task.create({
    title,
    description,
    assignTo,
    assignedBy,
  });

  const employeeSocket = req.users[assignTo];
  if (employeeSocket) {
    req.io.to(employeeSocket).emit("taskAssigned", {
      message: "New task assigned",
      task,
    });
  }
  res.json(task);
});

router.put("/:id/complete", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status: "completed" },
    { returnDocument: 'after' },
  );

  const managerSocket = req.users[task.assignedBy.toString()];

  if (managerSocket) {
    req.io.to(managerSocket).emit("taskCompleted", {
      message: "Task completed",
      task,
    });
  }
  res.json(task);
});

router.get("/employees", async (req, res) => {
  const employees = await User.find({ role: "employee" });
  res.json(employees);
});

router.get("/manager/:id", async (req, res) => {
  const tasks = await Task.find({ assignedBy: req.params.id });
  res.json(tasks);
});

router.get("/employee/:id", async (req, res) => {
  const tasks = await Task.find({ assignTo: req.params.id });
  res.json(tasks);
});

router.get("/users", async (req, res) => {
  const users = await User.find({});
  res.json(users);
});

export default router;
