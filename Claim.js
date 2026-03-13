const express = require("express");
const router = express.Router();

const Claim = require("../models/Claim");
const LostItem = require("../models/LostItem");
const FoundItem = require("../models/FoundItem");

/* Create Claim Request */

router.post("/", async (req, res) => {

  try {

    const { lostId, foundId, verificationDetails, userId } = req.body;

    const lost = await LostItem.findById(lostId);
    const found = await FoundItem.findById(foundId);

    if (!lost || !found) {
      return res.status(404).json({ message: "Item not found" });
    }

    /* Automatic Matching */

    let match = true;

    if (lost.itemName.toLowerCase() !== found.itemName.toLowerCase()) {
      match = false;
    }

    if (lost.color.toLowerCase() !== found.color.toLowerCase()) {
      match = false;
    }

    const status = match ? "pending" : "auto-rejected";

    const claim = new Claim({
      lostItem: lostId,
      foundItem: foundId,
      claimedBy: userId,
      verificationDetails,
      status
    });

    await claim.save();

    res.json({
      message: match
        ? "Claim submitted for admin verification"
        : "Claim automatically rejected",
      status
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


/* Admin - View All Claims */

router.get("/", async (req, res) => {

  const claims = await Claim.find()
    .populate("lostItem")
    .populate("foundItem")
    .populate("claimedBy", "name email");

  res.json(claims);

});


/* Admin Approve Claim */

router.put("/approve/:id", async (req, res) => {

  await Claim.findByIdAndUpdate(req.params.id, {
    status: "approved"
  });

  res.json({ message: "Claim approved" });

});


/* Admin Reject Claim */

router.put("/reject/:id", async (req, res) => {

  await Claim.findByIdAndUpdate(req.params.id, {
    status: "rejected"
  });

  res.json({ message: "Claim rejected" });

});

module.exports = router;