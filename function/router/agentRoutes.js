const express = require("express");
const router = express.Router();

const {prompt}=require("../controller/task")
router.post("/prompt", prompt);
module.exports = router;