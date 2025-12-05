
const express = require("express");
const router = express.Router();
const RoomsController = require("../controllers/roomsController");

router.get("/", RoomsController.getRooms);
router.get("/:id", RoomsController.getRoom);

module.exports = router;
