const express = require("express");
const router = express.Router();

const {
  createAttachment,
  // findByArticleId,
  // findById,
  // remove,
  // download,
} = require("../controllers/attachmentsController");

const authenticateUser = require("../middleware/authMiddleware");

router.post(
  "/collections/:collection_id/articles/:article_id/attachments/upload",
  authenticateUser,
  createAttachment,
);

module.exports = router;
