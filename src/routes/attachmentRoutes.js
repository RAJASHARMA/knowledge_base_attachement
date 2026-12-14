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
    destination: (req, _file, callback) => {
      const { articleId } = req.params;
      const destination = path.join(
        uploadDirectory,
        "articles",
        String(articleId),
      );
      fs.mkdirSync(destination, { recursive: true });
      callback(null, destination);
    },
    filename: (_req, file, callback) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      callback(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const uploadAttachments = upload.any();

router.post(
  "/collections/:collectionId/articles/:articleId/attachments",
  authenticateUser,
  uploadAttachments,
  createAttachment,
);
router.get(
  "/collections/:collectionId/articles/:articleId/attachments",
  authenticateUser,
  findAttachmentsByArticleId,
);
router.get("/attachments/:id/download", authenticateUser, downloadAttachment);
router.delete(
  "/collections/:collectionId/articles/:articleId/attachments/:id",
  authenticateUser,
  removeAttachment,
);

module.exports = router;
