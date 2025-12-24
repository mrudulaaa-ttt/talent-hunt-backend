const express = require("express");
const router = express.Router();
const {
  submitResult,
  verifyRoll,
  getLevels
} = require("../controllers/resultController");

router.get("/levels", getLevels);
router.post("/verify", verifyRoll);
router.post("/submit", submitResult);

module.exports = router;
