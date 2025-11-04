const Task = require('../models/Task');


const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id }).populate(
      'assignedBy',
      'name'
    );
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

const createTask = async (req, res) => {
  const { taskName, assignedTo } = req.body;
  try {
    const newTask = new Task({
      taskName,
      assignedTo,
      assignedBy: req.user.id,
    });
    const task = await newTask.save();
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  try {
    let task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }
    task.status = status;
    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTaskStatus,
};
