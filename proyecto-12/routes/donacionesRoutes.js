const express = require("express");
const router = express.Router();
const controller = require("../controllers/donacionesController");

router.get("/", controller.getDonaciones);
router.post("/", controller.createDonacion);
router.put("/:id", controller.updateDonacion);
router.delete("/:id", controller.deleteDonacion);

module.exports = router;
