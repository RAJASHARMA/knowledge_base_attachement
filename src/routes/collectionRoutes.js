const express = require("express");

const router = express.Router();

const {
  createCollection,
  getCollectionsByUserId,
  updateCollection,
  deleteCollection,
} = require("../controllers/collectionsController");

const authenticateUser = require("../middleware/authMiddleware");

router.post("/", authenticateUser, createCollection);
router.get("/", authenticateUser, getCollectionsByUserId);
router.put("/:id", authenticateUser, updateCollection);
router.delete("/:id", authenticateUser, deleteCollection);

module.exports = router;
