const fs = require("fs");
const path = require("path");
const attachmentService = require("../services/attachmentService");
const { UploadAttachmentDto, AttachmentDto } = require("../dtos");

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
  // #swagger.tags = ['Attachments']
  // #swagger.summary = 'Upload multiple attachments'
  // #swagger.description = 'Store files on disk and metadata in PostgreSQL.'
  try {
    const files = req.files
      ? Array.isArray(req.files)
        ? req.files
        : Object.values(req.files).flat()
      : [];

    const articleId = req.params.articleId;
    const collectionId = req.params.collectionId;
    const dto = new UploadAttachmentDto({
      articleId,
      collectionId,
      files,
    });

    const attachments = await attachmentService.create({
      userId: req.user.id,
      collectionId: dto.collectionId,
      articleId: dto.articleId,
      files: dto.files,
    });

    return res.status(201).json({
      success: true,
      message: "Attachments uploaded successfully",
      data: attachments.map((attachment) => new AttachmentDto(attachment)),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const findAttachmentsByArticleId = async (req, res) => {
  // #swagger.tags = ['Attachments']
  // #swagger.summary = 'List article attachments'
  // #swagger.description = 'Return attachments belonging to an owned article.'
  try {
    const articleId = req.params.articleId;
    const collectionId = req.params.collectionId;

    const attachments = await attachmentService.findByArticleId(articleId, {
      userId: req.user.id,
      collectionId,
    });

    return res.status(200).json({
      success: true,
      message: "Attachments retrieved successfully",
      data: attachments.map((attachment) => new AttachmentDto(attachment)),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const removeAttachment = async (req, res) => {
  // #swagger.tags = ['Attachments']
  // #swagger.summary = 'Delete an attachment'
  // #swagger.description = 'Delete a stored attachment and its metadata.'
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

    const storagePath = attachment.storage_path;
    const absolutePath = path.isAbsolute(storagePath)
      ? storagePath
      : path.join(process.cwd(), storagePath);

    if (fs.existsSync(absolutePath)) fs.unlinkSync(absolutePath);

    return res.status(200).json({
      success: true,
      message: "Attachment removed successfully",
      data: new AttachmentDto(attachment),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const downloadAttachment = async (req, res) => {
  // #swagger.tags = ['Attachments']
  // #swagger.summary = 'Download an attachment'
  // #swagger.description = 'Download an attachment owned by the authenticated user.'
  try {
    const id = req.params.attachmentId || req.params.id;
    const attachment = await attachmentService.download(id, req.user.id);
    const storagePath = attachment.storage_path;
    const absolutePath = path.isAbsolute(storagePath)
      ? storagePath
      : path.join(process.cwd(), storagePath);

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
  removeAttachment,
  downloadAttachment,
};
