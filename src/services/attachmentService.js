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

const validateArticle = async ({ user_id, collection_id, article_id }) => {
  const article = await findArticleById(article_id);
  if (!article) {
    const error = new AttachmentServiceError("Article not found", 404);
    throw error;
  }

  if (String(article.collection_id) !== String(collection_id)) {
    const error = new AttachmentServiceError(
      "Article does not belong to this collection",
      400,
    );
    throw error;
  }

  const collection = await findCollectionById(collection_id);
  if (!collection || String(collection.user_id) !== String(user_id)) {
    const error = new AttachmentServiceError(
      "Collection not found or access denied",
      403,
    );
    throw error;
  }

  return article;
};

const create = async ({ user_id, collection_id, article_id, files }) => {
  await validateArticle({ user_id, collection_id, article_id });

  if (!files || files.length === 0) {
    throw new AttachmentServiceError("At least one file is required", 400);
  }

  const attachments = await Promise.all(
    files.map((file) =>
      createAttachment({
        filename: file.originalname,
        storage_path: pathForDatabase(file.path),
        mime_type: file.mimetype,
        size: file.size,
        article_id,
      }),
    ),
  );

  await articleJobService.startByArticleId(article_id);
  return attachments;
};

const pathForDatabase = (filePath) =>
  filePath.replace(/\\/g, "/").replace(/^.*\/uploads\//, "uploads/");

const findByArticleId = async (article_id, { user_id, collection_id } = {}) => {
  if (user_id && collection_id) {
    await validateArticle({ user_id, collection_id, article_id });
  }
  return await findAttachmentsByArticleId(article_id);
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

  await validateArticle({
    user_id: userId,
    collection_id: article.collection_id,
    article_id: attachment.article_id,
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
