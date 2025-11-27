const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  themePreference: {
    type: String,
    enum: ["light", "dark"],
    default: "light",
  },
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

UserSchema.virtual('tasks', {
  ref: 'Topic',
  localField: '_id',
  foreignField: 'assignTo'
});

module.exports = mongoose.model("User", UserSchema);
