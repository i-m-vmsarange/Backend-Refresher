const express = require("express");
const noteModel = require("./models/note.model");
const app = express();

app.use(express.json());

/**
 *  POST api/save
 * @description to create note
 */

app.post("/api/save", async (req, res) => {
  const { title, description } = req.body;

  const note = await noteModel.create({
    title,
    description,
  });

  res.status(200).json({
    message: "Note created successfully",
    note,
  });
});

/**
 * GET
 * @description to fetch all notes
 */
app.get("/api/notes", async (req, res) => {
  const notes = await noteModel.find();

  res.status(200).json({
    message: "Notes fetched successfully",
    notes,
  });
});

/**
 * DELETE
 * @description delete note with a given id
 */

app.delete("/api/delete/:id", async (req, res) => {
  const noteId = req.params.id;

  const deletedNote = await noteModel.findByIdAndDelete(noteId);

  if (!deletedNote) {
    res.status(409).json({
      message: "Not a valid id or note does not exist!!!",
    });
  }

  res.status(200).json({
    message: "Note deleted successfully",
    deletedNote,
  });
});

/**
 * PATCH
 * @description update the description of note
 */

app.patch("/api/update/:id", async (req, res) => {
  const noteId = req.params.id;

  const description = req.body.description;

  const udpatedNote = await noteModel.findByIdAndUpdate(noteId, {
    description,
  });

  res.status(200).json({
    message: "Note updated successfully",
    udpatedNote,
  });
});

module.exports = app;
