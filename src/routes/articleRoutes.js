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
  "/collections/:collectionId/articles",
  authenticateUser,
  createArticle,
);
router.get(
  "/collections/:collectionId/articles",
  authenticateUser,
  getArticlesByCollectionId,
);
router.get(
  "/collections/:collectionId/articles/:id",
  authenticateUser,
  findArticleById,
);
router.put(
  "/collections/:collectionId/articles/:id",
  authenticateUser,
  updateArticle,
);
router.delete(
  "/collections/:collectionId/articles/:id",
  authenticateUser,
  removeArticle,
);

module.exports = router;
