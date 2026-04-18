const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  getAllSounds,
  uploadSound,
  deleteSound,
} = require("../controllers/soundController");

router.get("/", getAllSounds);
router.post("/", upload.single("audio"), uploadSound);
router.delete("/:id", deleteSound);

module.exports = router;
