const express = require("express");
const router = express.Router();

const LostItem = require("../models/LostItem");
const FoundItem = require("../models/FoundItem");

/* GET STUDENT REPORTS */

router.get("/", async (req, res) => {

  try {

    const email = req.query.email;

    const lostItems = await LostItem.find({ reportedBy: email });
    const foundItems = await FoundItem.find({ reportedBy: email });

    res.json({
      lostItems,
      foundItems
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});


/* ADMIN APPROVE */

router.put("/approve/:id", async (req, res) => {

  try {

    const id = req.params.id;

    let item = await LostItem.findByIdAndUpdate(
      id,
      { status: "approved" },
      { new: true }
    );

    if (!item) {

      item = await FoundItem.findByIdAndUpdate(
        id,
        { status: "approved" },
        { new: true }
      );

    }

    res.json(item);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});


/* ADMIN REJECT */

router.put("/reject/:id", async (req, res) => {

  try {

    const id = req.params.id;

    let item = await LostItem.findByIdAndUpdate(
      id,
      { status: "rejected" },
      { new: true }
    );

    if (!item) {

      item = await FoundItem.findByIdAndUpdate(
        id,
        { status: "rejected" },
        { new: true }
      );

    }

    res.json(item);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

module.exports = router;