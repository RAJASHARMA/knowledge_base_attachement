const express = require("express");

const router = express.Router();

const {
  createArticle,
  getArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
} = require("../controllers/articlesController");

const authenticateUser = require("../middleware/authMiddleware");

router.post(
  "/collections/:collection_id/articles",
  authenticateUser,
  createArticle,
);
router.get(
  "/collections/:collection_id/articles",
  authenticateUser,
  getArticlesByCollectionId,
);
router.get(
  "/collections/:collection_id/articles/:id",
  authenticateUser,
  findArticleById,
);
router.put(
  "/collections/:collection_id/articles/:id",
  authenticateUser,
  updateArticle,
);
router.delete(
  "/collections/:collection_id/articles/:id",
  authenticateUser,
  removeArticle,
);

module.exports = router;
