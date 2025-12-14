const express = require("express");
const router = express.Router();
const Entry = require("../models/PasswordEntry");
const auth = require("../middleware/auth");

// create entry (expects ciphertext)
router.post("/", auth, async (req, res) => {
  try {
    const { title, username, passwordEncrypted, notes } = req.body;
    if (!title || !passwordEncrypted) return res.status(400).json({ msg: "Missing fields" });

    const e = new Entry({
      userId: req.userId,
      title,
      username,
      passwordEncrypted,
      notes
    });

    await e.save();
    res.json(e);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// list entries
router.get("/", auth, async (req, res) => {
  try {
    const list = await Entry.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// delete
router.delete("/:id", auth, async (req, res) => {
  try {
    await Entry.deleteOne({ _id: req.params.id, userId: req.userId });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
