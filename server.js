import express from "express";
import mongoose, { mongo } from "mongoose";
import { todoModel } from "./schema/todo.schema.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 2424;

const connectToDb = async () => {
  await mongoose.connect(
    "mongodb+srv://Bolormaa:Bolor0924@cluster0.6piodys.mongodb.net/"
  );
};
connectToDb();

app.get("/get-up", async (req, res) => {
  const user = await todoModel.find();
  res.json(user);
});

app.post("/todo", async (req, res) => {
  const data = req.body;

  const taskName = data.name;
  const isDone = data.done;

  const createdTodo = await todoModel.create({
    task: taskName,
    isDone: isDone,
  });
  res.json(createdTodo);
});

app.listen(PORT, () => {
  console.log(`app ajillaj baina http://localhost:${PORT}/`);
});
