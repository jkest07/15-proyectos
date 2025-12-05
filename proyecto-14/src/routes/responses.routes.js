const { Router } = require("express");
const {
  getResponsesBySurvey,
  submitResponse
} = require("../controllers/responses.controller");

const router = Router();

router.get("/:surveyId", getResponsesBySurvey);
router.post("/:surveyId", submitResponse);

module.exports = router;
