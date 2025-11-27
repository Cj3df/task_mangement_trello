const mongoose = require("mongoose");

const TopicSchema = new mongoose.Schema({
  topicName: {
    type: String,
    required: true,
  },
  assignTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  assignBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending",
  },

  startDate: {
    type: Date,
    default: Date.now,
  },
  deadline: {
    type: Date,
    required: false,
  },
}, {
  toJSON: { virtuals: true }, // Include virtuals when converting to JSON
  toObject: { virtuals: true } // Include virtuals when converting to Objects
});

TopicSchema.virtual('subtopics', {
  ref: 'SubTopic',
  localField: '_id',
  foreignField: 'topic'
});

module.exports = mongoose.model("Topic", TopicSchema);
