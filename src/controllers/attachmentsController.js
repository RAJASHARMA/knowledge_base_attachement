const fs = require("fs");
const path = require("path");
const attachmentService = require("../services/attachmentService");

const handleError = (error, res) => {
  if (error instanceof attachmentService.AttachmentServiceError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  console.error("Attachment controller error:", error);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

const createAttachment = async (req, res) => {
  try {
    const article_id = req.params.articleId || req.params.article_id;
    const collection_id = req.params.collectionId || req.params.collection_id;
    const files = req.files
      ? Array.isArray(req.files)
        ? req.files
        : Object.values(req.files).flat()
      : [];

    const attachments = await attachmentService.create({
      user_id: req.user.id,
      collection_id,
      article_id,
      files,
    });

    return res.status(201).json({
      success: true,
      message: "Attachments uploaded successfully",
      data: attachments,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const findAttachmentsByArticleId = async (req, res) => {
  try {
    const article_id = req.params.articleId || req.params.article_id;
    const collection_id = req.params.collectionId || req.params.collection_id;

    const attachments = await attachmentService.findByArticleId(article_id, {
      user_id: req.user.id,
      collection_id,
    });

    return res.status(200).json({
      success: true,
      message: "Attachments retrieved successfully",
      data: attachments,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const findAttachmentById = async (req, res) => {
  try {
    const attachment = await attachmentService.findById(
      req.params.id,
      req.user.id,
    );

    if (!attachment) {
      return res
        .status(404)
        .json({ success: false, message: "Attachment not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Attachment retrieved successfully",
      data: attachment,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const removeAttachment = async (req, res) => {
  try {
    const attachment = await attachmentService.remove(
      req.params.id,
      req.user.id,
    );

    if (!attachment) {
      return res
        .status(404)
        .json({ success: false, message: "Attachment not found" });
    }

    const absolutePath = path.isAbsolute(attachment.storage_path)
      ? attachment.storage_path
      : path.join(process.cwd(), attachment.storage_path);

    if (fs.existsSync(absolutePath)) fs.unlinkSync(absolutePath);

    return res.status(200).json({
      success: true,
      message: "Attachment removed successfully",
      data: attachment,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const downloadAttachment = async (req, res) => {
  try {
    const id = req.params.attachmentId || req.params.id;
    const attachment = await attachmentService.download(id, req.user.id);
    const absolutePath = path.isAbsolute(attachment.storage_path)
      ? attachment.storage_path
      : path.join(process.cwd(), attachment.storage_path);

    if (!fs.existsSync(absolutePath)) {
      return res
        .status(404)
        .json({ success: false, message: "Stored attachment file not found" });
    }

    return res.download(absolutePath, attachment.filename);
  } catch (error) {
    return handleError(error, res);
  }
};

module.exports = {
  createAttachment,
  findAttachmentsByArticleId,
  findAttachmentById,
  removeAttachment,
  downloadAttachment,
};
