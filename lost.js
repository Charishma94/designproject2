const express = require("express");
const router = express.Router();
const multer = require("multer");

const LostItem = require("../models/LostItem");
const FoundItem = require("../models/FoundItem");

const storage = multer.memoryStorage();
const upload = multer({ storage });

/* REPORT LOST ITEM */

router.post("/", upload.any(), async (req, res) => {

  try {

    const { itemName, category, reportedBy } = req.body;

    /* SAVE LOST ITEM */

    const newLost = new LostItem({
      itemName,
      category,
      reportedBy,
      details: req.body,
      status: "pending"
    });

    await newLost.save();


    /* FIND MATCHES BASED ON ITEM NAME */

    const matches = await FoundItem.find({
      itemName: { $regex: new RegExp(itemName, "i") }
    });


    console.log("Lost Item:", itemName);
    console.log("Matches Found:", matches);


    res.json({
      message: "Lost item saved",
      matches
    });

  } catch (error) {

    console.error("Lost Route Error:", error);

    res.status(500).json({
      message: "Error saving lost item"
    });

  }

});

module.exports = router;