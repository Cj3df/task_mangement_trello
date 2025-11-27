const mongoose = require("mongoose");

const SubTopicSchema = new mongoose.Schema({
  subTopicName: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["Pending", "Completed"],
    default: "Pending",
  },
  deadline: {
    type: Date,
    required: false,
  },
  topic: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Topic",
    required: true,
  },
});

module.exports = mongoose.model("SubTopic", SubTopicSchema);
