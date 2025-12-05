const { Router } = require("express");
const {
  getSurveys,
  createSurvey,
  updateSurvey,
  deleteSurvey
} = require("../controllers/surveys.controller");

const router = Router();

router.get("/", getSurveys);
router.post("/", createSurvey);
router.put("/:id", updateSurvey);
router.delete("/:id", deleteSurvey);

module.exports = router;
