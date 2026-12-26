import path from "node:path";
import fs from "node:fs";
import express from "express";
import cors from "cors";
import "dotenv/config.js";

const server = express();

server.use(express.json());
server.use(cors());

const PORT = process.env.PORT || 8080;
const dataPath = path.resolve("data", "data.json");

function readData() {
  const data = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

server.get("/tasks", (req, res) => {
  const tasks = readData();
  res.status(200).json(tasks);
});
server.post("/tasks", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: "Sarlavha topilmadi" });
  const tasks = readData();
  const newId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;
  const newTask = { id: newId, title: title, completed: false };
  tasks.push(newTask);
  writeData(tasks);
  res.status(201).json(newTask);
});
server.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const tasks = readData();
  const task = tasks.find((item) => item.id === id);
  if (!task) return res.status(404).json({ message: "ID topilmadi" });
  if (req.body.title !== undefined) task.title = req.body.title;
  if (req.body.completed !== undefined) task.completed = req.body.completed;
  writeData(tasks);
  res.status(200).json(task);
});
server.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const tasks = readData();
  const task = tasks.filter((item) => item.id !== id);
  if (tasks.length === task.length) return res.status(404).json({ message: "ID topilmadi" });
  writeData(task);
  res.status(200).json({message: "O'chirildi"})

});

server.listen(PORT, () => {
  console.log(`Server is running port ${PORT}`);
});
