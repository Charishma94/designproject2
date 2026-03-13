const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const FoundItem = require("../models/FoundItem");

/* MULTER CONFIGURATION */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* ADD FOUND ITEM */

router.post("/", upload.single("image"), async (req, res) => {
  try {

    const { itemName, category, dateTime, reportedBy } = req.body;

    const newItem = new FoundItem({
      itemName,
      category,
      dateTime,
      reportedBy,
      image: req.file ? req.file.filename : null
    });

    await newItem.save();

    res.json({
      message: "Found item reported successfully",
      item: newItem
    });

  } catch (error) {

    console.error("Error saving found item:", error);
    res.status(500).json({ message: "Server Error" });

  }
});

/* GET ALL FOUND ITEMS */

router.get("/", async (req, res) => {
  try {

    const { category } = req.query;

    let query = {};

    if (category) {
      query.category = category;
    }

    const items = await FoundItem.find(query);

    res.json(items);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});

/* GET SINGLE ITEM */

router.get("/:id", async (req, res) => {
  try {

    const item = await FoundItem.findById(req.params.id);

    res.json(item);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});

module.exports = router;