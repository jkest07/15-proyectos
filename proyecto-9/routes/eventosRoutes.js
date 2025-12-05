const express = require("express");
const router = express.Router();
const {
  listarEventos,
  crearEvento,
  venderTicket
} = require("../controllers/eventosController");

router.get("/", listarEventos);
router.post("/", crearEvento);
router.put("/:id/vender", venderTicket);

module.exports = router;
