import { Router } from "express";
import * as controller from "../controllers/fuel.controller.js";

const router = Router();

router.get("/", controller.getFuelRecords);
router.post("/", controller.addFuelRecord);

export default router;
