const Task = require("../models/task.model");

let taskCache = {
  data: null,
  timestamp: null,
};

exports.createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      userId: req.user.id,
    });

    taskCache = {
      data: null,
      timestamp: null,
    };

    res.status(201).json({
      message: "Task created",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const now = Date.now();

    if (taskCache.data && now - taskCache.timestamp < 60000) {
      return res.json({
        source: "cache",
        tasks: taskCache.data,
      });
    }

    const tasks = await Task.find({
      userId: req.user.id,
    });

    taskCache = {
      data: tasks,
      timestamp: now,
    };

    res.json({
      source: "database",
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    taskCache = {
      data: null,
      timestamp: null,
    };

    res.json({
      message: "Task updated",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);

    taskCache = {
      data: null,
      timestamp: null,
    };

    res.json({
      message: "Task deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
