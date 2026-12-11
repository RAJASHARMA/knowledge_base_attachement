const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const {
  createAttachment,
  findAttachmentsByArticleId,
  removeAttachment,
  downloadAttachment,
} = require("../controllers/attachmentsController");

const authenticateUser = require("../middleware/authMiddleware");

const uploadDirectory = path.join(process.cwd(), "uploads");
fs.mkdirSync(uploadDirectory, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, callback) => {
      const { article_id } = req.params;
      const destination = path.join(
        uploadDirectory,
        "articles",
        String(article_id),
      );
      fs.mkdirSync(destination, { recursive: true });
      callback(null, destination);
    },
    filename: (_req, file, callback) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const extension = path.extname(file.originalname);
      callback(null, `${uniqueSuffix}${extension}`);
    },
  }),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

const uploadAttachments = upload.any();

router.post(
  "/collections/:collection_id/articles/:article_id/attachments",
  authenticateUser,
  uploadAttachments,
  createAttachment,
);

router.post(
  "/collections/:collection_id/articles/:article_id/attachments/upload",
  authenticateUser,
  uploadAttachments,
  createAttachment,
);

router.get(
  "/collections/:collection_id/articles/:article_id/attachments",
  authenticateUser,
  findAttachmentsByArticleId,
);

router.get("/attachments/:id/download", authenticateUser, downloadAttachment);

router.delete("/attachments/:id", authenticateUser, removeAttachment);

router.delete(
  "/collections/:collection_id/articles/:article_id/attachments/:id",
  authenticateUser,
  removeAttachment,
);

module.exports = router;
