const express = require("express");
const router = express.Router();
const controller = require("../controllers/facturasController");

router.get("/", controller.getFacturas);
router.post("/", controller.createFactura);
router.put("/:id", controller.updateFactura);
router.delete("/:id", controller.deleteFactura);

module.exports = router;
