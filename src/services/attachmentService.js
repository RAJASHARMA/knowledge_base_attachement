const {
  createAttachment,
  findAttachmentsByArticleId,
  findAttachmentById,
  removeAttachment,
} = require("../models/attachment");
const {
  findById: findArticleById,
} = require("../repositories/articleRepository");
const {
  findById: findCollectionById,
} = require("../repositories/collectionRepository");
const articleJobService = require("./articleJobService");

class AttachmentServiceError extends Error {
  constructor(message, statusCode = 400, code) {
    super(message);
    this.name = "AttachmentServiceError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

const validateArticle = async ({ userId, collectionId, articleId }) => {
  const article = await findArticleById(articleId);
  if (!article) {
    const error = new AttachmentServiceError("Article not found", 404);
    throw error;
  }

  const articleCollectionId = article.collection_id;
  if (String(articleCollectionId) !== String(collectionId)) {
    const error = new AttachmentServiceError(
      "Article does not belong to this collection",
      400,
    );
    throw error;
  }

  const collection = await findCollectionById(collectionId);
  const collectionUserId = collection?.user_id;
  if (!collection || String(collectionUserId) !== String(userId)) {
    const error = new AttachmentServiceError(
      "Collection not found or access denied",
      403,
    );
    throw error;
  }

  return article;
};

const create = async ({ userId, collectionId, articleId, files }) => {
  await validateArticle({ userId, collectionId, articleId });

  if (!files || files.length === 0) {
    throw new AttachmentServiceError("At least one file is required", 400);
  }

  const attachments = await Promise.all(
    files.map((file) =>
      createAttachment({
        filename: file.originalname,
        storagePath: pathForDatabase(file.path),
        mimeType: file.mimetype,
        size: file.size,
        articleId,
      }),
    ),
  );

  await articleJobService.startByArticleId(articleId);
  return attachments;
};

const pathForDatabase = (filePath) =>
  filePath.replace(/\\/g, "/").replace(/^.*\/uploads\//, "uploads/");

const findByArticleId = async (articleId, { userId, collectionId } = {}) => {
  if (userId && collectionId) {
    await validateArticle({ userId, collectionId, articleId });
  }
  return await findAttachmentsByArticleId(articleId);
};

const validateAttachment = async (id, userId) => {
  const attachment = await findAttachmentById(id);
  if (!attachment) {
    throw new AttachmentServiceError("Attachment not found", 404);
  }

  const article = await findArticleById(attachment.article_id);
  if (!article) {
    throw new AttachmentServiceError("Article not found", 404);
  }

  const collectionId = article.collection_id;
  const articleId = attachment.article_id;
  await validateArticle({
    userId,
    collectionId,
    articleId,
  });
  return attachment;
};

const findById = async (id, userId) => validateAttachment(id, userId);

const remove = async (id, userId) => {
  await validateAttachment(id, userId);
  const attachment = await removeAttachment(id);
  if (attachment) {
    await articleJobService.startByArticleId(attachment.article_id);
  }
  return attachment;
};

const download = async (id, userId) => {
  const attachment = await validateAttachment(id, userId);
  return attachment;
};

module.exports = {
  AttachmentServiceError,
  create,
  findByArticleId,
  findById,
  remove,
  download,
};
