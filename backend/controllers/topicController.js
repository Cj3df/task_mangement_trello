const Topic = require("../models/Topic");

// Get all topics
const getTopics = async (req, res) => {
  try {
    const { view, status, from, to, assigner } = req.query;
    let query = {};

    if (view === "assignedToMe") {
      query.assignTo = req.user.id;
    } else if (view === "assignedByMe") {
      query.assignBy = req.user.id;
    } else {
        // Default to assignedToMe if not specified, or allow fetching all if needed
        // For now, defaulting to assignedToMe to show "my tasks"
         query.assignTo = req.user.id;
    }

    if (status) {
      query.status = status;
    }

    if (from && to) {
      query.startDate = { $gte: new Date(from), $lte: new Date(to) };
    }

    if (assigner) {
      query.assignBy = assigner;
    }

    const topics = await Topic.find(query)
      .populate("assignTo", "name")
      .populate("assignBy", "name");
    res.json(topics);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

// Create a topic
const createTopic = async (req, res) => {
  const { topicName, assignTo, deadline } = req.body;
  try {
    const newTopic = new Topic({
      topicName,
      assignTo,
      deadline,
      assignBy: req.user.id,
    });
    const topic = await newTopic.save();
    res.json(topic);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

// Update a topic
const updateTopic = async (req, res) => {
  const { topicName, assignTo, deadline, status } = req.body;
  try {
    let topic = await Topic.findById(req.params.id);
    if (!topic) {
      return res.status(404).json({ msg: "Topic not found" });
    }

    // Check user authorization (assigner or assignee can likely update status, but for now let's just check if it exists)
    // For strictness: if (topic.assignBy.toString() !== req.user.id && topic.assignTo.toString() !== req.user.id) ...

    const topicFields = {};
    if (topicName) topicFields.topicName = topicName;
    if (assignTo) topicFields.assignTo = assignTo;
    if (deadline) topicFields.deadline = deadline;
    if (status) topicFields.status = status;

    topic = await Topic.findByIdAndUpdate(
      req.params.id,
      { $set: topicFields },
      { new: true }
    );

    res.json(topic);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

// Delete a topic
const deleteTopic = async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id);
    if (!topic) {
      return res.status(404).json({ msg: "Topic not found" });
    }

    // Ensure the user is the creator (assigner)
    if (topic.assignBy.toString() !== req.user.id) {
      return res.status(401).json({ msg: "User not authorized to delete this topic" });
    }

    await Topic.findByIdAndDelete(req.params.id);
    res.json({ msg: "Topic removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

module.exports = {
  getTopics,
  createTopic,
  updateTopic,
  deleteTopic,
};
