const express = require("express");

const router = express.Router();

const { getArticleJobStatus } = require("../controllers/articleJobsController");
const authenticateUser = require("../middleware/authMiddleware");

router.get(
  "/articles/:articleId/jobs/:jobId",
  authenticateUser,
  getArticleJobStatus,
);

module.exports = router;
