import { Router } from "express";
import * as controller from "../controllers/maintenance.controller.js";

const router = Router();

router.get("/", controller.getMaintenance);
router.post("/", controller.createMaintenance);

export default router;
