const express = require("express");
const router = express.Router();
const { exportResults } = require("../controllers/exportController");

router.get("/export", exportResults);

module.exports = router;
