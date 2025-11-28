const e = require("express");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const getUsers = async (req, res) => {
  try {
    // Populate tasks (virtual) and their subtopics (virtual)
    const users = await User.find()
      .populate({
        path: 'tasks',
        populate: {
          path: 'subtopics',
          model: 'SubTopic'
        }
      });

    // Format data to match frontend kb.jsx structure
    const formattedUsers = users.map(user => ({
      id: user._id,
      name: user.name,
      age: user.age,
      email: user.email,
      // avatar: user.name ? user.name.substring(0, 2).toUpperCase() : '??',
      tasks: user.tasks ? user.tasks.map(task => ({
        id: task._id,
        title: task.topicName,
        subtasks: task.subtopics ? task.subtopics.map(sub => sub.subTopicName) : []
      })) : []
    }));

    res.json(formattedUsers);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  try {
    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    res.json({ msg: "Password updated" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

const updateTheme = async (req, res) => {
  const { theme } = req.body;
  try {
    const user = await User.findById(req.user.id);
    user.themePreference = theme;
    await user.save();
    res.json({ msg: "Theme updated" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

const updateProfile = async (req, res) => {
  const { name, age } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (name) user.name = name;
    if (age) user.age = age;
    await user.save();
    res.json({ msg: "Profile updated", user });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

module.exports = {
  getUsers,
  getMe,
  changePassword,
  updateTheme,
  updateProfile,
};
