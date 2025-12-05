
const express = require("express");
const router = express.Router();
const BookingsController = require("../controllers/bookingsController");

router.get("/", BookingsController.getBookings);
router.post("/", BookingsController.createBooking);
router.put("/:id/cancel", BookingsController.cancelBooking);

module.exports = router;

