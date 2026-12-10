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
    const error = new AttachmentServiceError(
      "At least one file is required",
      400,
    );
    throw error;
  }

  return Promise.all(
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
};

const pathForDatabase = (filePath) =>
  filePath.replace(/\\/g, "/").replace(/^.*\/uploads\//, "uploads/");

const findByArticleId = async (article_id, { user_id, collection_id } = {}) => {
  if (user_id && collection_id) {
    await validateArticle({ user_id, collection_id, article_id });
  }
  return await findAttachmentsByArticleId(article_id);
};

const findById = async (id) => await findAttachmentById(id);

const remove = async (id) => await removeAttachment(id);

const download = async (id) => {
  const attachment = await findAttachmentById(id);
  if (!attachment) {
    const error = new AttachmentServiceError("Attachment not found", 404);
    throw error;
  }
  return attachment;
};

module.exports = {
  create,
  findByArticleId,
  findById,
  remove,
  download,
};
