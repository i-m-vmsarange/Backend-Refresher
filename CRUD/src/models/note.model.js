const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      unique: [true, "title should be unique"],
      required: [true, "title is required"],
    },
    description: {
      type: String,
      required: [true, "description of note is required"],
    },
  },
  {
    timestamps: true,
  },
);

const noteModel = mongoose.model("note", noteSchema);

module.exports = noteModel;
