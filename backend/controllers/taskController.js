
const { Task } = require("../models");

const getTasks = async (req, res) => {
  try { res.json(await Task.findAll({ where: { userId: req.userId } })); }
  catch (err) { res.status(500).json({ message: err.message }); }
};
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const task = await Task.create({ title, description, status: status || "todo", userId: req.userId });
    res.status(201).json(task);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.userId } });
    if (!task) return res.status(404).json({ message: "Task not found" });
    await task.update(req.body);
    res.json(task);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.userId } });
    if (!task) return res.status(404).json({ message: "Task not found" });
    await task.destroy();
    res.json({ message: "Deleted" });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
