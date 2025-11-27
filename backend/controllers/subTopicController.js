const SubTopic = require("../models/SubTopic");
const Topic = require("../models/Topic");

// Get all sub-topics for a topic
/*
const getSubTopics = async (req, res) => {
  try {
    const subTopics = await SubTopic.find({ topic: req.params.topicId });
    res.json(subTopics);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};
*/

// Create a sub-topic
const createSubTopic = async (req, res) => {
  const { subTopicName, description, deadline } = req.body;
  try {
    const topic = await Topic.findById(req.params.topicId);
    if (!topic) {
      return res.status(404).json({ msg: "Topic not found" });
    }

    const newSubTopic = new SubTopic({
      subTopicName,
      description,
      deadline,
      topic: req.params.topicId,
    });

    const subTopic = await newSubTopic.save();
    res.json(subTopic);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};

// Update a sub-topic
/*
const updateSubTopic = async (req, res) => {
  const { subTopicName, description, status, deadline } = req.body;
  try {
    let subTopic = await SubTopic.findById(req.params.id);
    if (!subTopic) {
      return res.status(404).json({ msg: "Sub-topic not found" });
    }

    const topic = await Topic.findById(subTopic.topic);

    // if (topic.assignBy.toString() === req.user.id) {
    //   if (status === "Completed" && subTopic.status === "Pending") {
    //     return res.status(401).json({ msg: "User not authorized to complete the task" });
    //   }
    //   subTopic.subTopicName = subTopicName || subTopic.subTopicName;
    //   subTopic.description = description || subTopic.description;
    //   subTopic.status = status || subTopic.status;
    //   subTopic.deadline = deadline || subTopic.deadline;}else
    if (topic.assignTo.toString() === req.user.id) {
      // Assignee can only update status
      // if (subTopicName || description || deadline) {
      //   return res.status(401).json({
      //     msg: "User not authorized to update details other than status",
      //   });
      // }
      subTopic.status = status || subTopic.status;
    } else {
      return res.status(401).json({ msg: "User not authorized" });
    }

    await subTopic.save();
    res.json(subTopic);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};
*/

// Delete a sub-topic
/*
const deleteSubTopic = async (req, res) => {
  try {
    let subTopic = await SubTopic.findById(req.params.id);
    if (!subTopic) {
      return res.status(404).json({ msg: "Sub-topic not found" });
    }

    const topic = await Topic.findById(subTopic.topic);

    // Only the assigner can delete the sub-topic
    if (topic.assignBy.toString() !== req.user.id) {
      return res.status(401).json({ msg: "User not authorized" });
    }

    // await subTopic.remove();
    await SubTopic.findByIdAndDelete(req.params.id);
    res.json({ msg: "Sub-topic removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Server Error" });
  }
};
*/

module.exports = {
  // getSubTopics,
  createSubTopic,
  // updateSubTopic,
  // deleteSubTopic,
};
