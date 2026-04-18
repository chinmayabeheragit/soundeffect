const fs = require("fs");
const path = require("path");
const Sound = require("../models/Sound");

// GET /api/sounds — get all sounds
const getAllSounds = async (req, res) => {
  try {
    const sounds = await Sound.find().sort({ createdAt: -1 });
    res.json(sounds);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/sounds — upload a new sound
const uploadSound = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No audio file provided" });
    }

    const originalName = req.file.originalname;
    // Strip extension and clean up name for button display
    const displayName = originalName
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]/g, " ")
      .trim();

    const sound = await Sound.create({
      originalName,
      displayName,
      filename: req.file.filename,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });

    res.status(201).json(sound);
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

// DELETE /api/sounds/:id — delete a sound
const deleteSound = async (req, res) => {
  try {
    const sound = await Sound.findById(req.params.id);
    if (!sound) {
      return res.status(404).json({ message: "Sound not found" });
    }

    // Delete the file from disk
    const filePath = path.join(__dirname, "../uploads", sound.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await sound.deleteOne();
    res.json({ message: "Sound deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
};

module.exports = { getAllSounds, uploadSound, deleteSound };
