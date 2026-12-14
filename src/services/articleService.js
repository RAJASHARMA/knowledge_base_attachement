const {
  createArticle,
  findArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
} = require("../models/article");
const {
  findById: findCollectionById,
} = require("../repositories/collectionRepository");
const articleJobService = require("./articleJobService");

class ArticleServiceError extends Error {
  constructor(message, statusCode = 400, code) {
    super(message);
    this.name = "ArticleServiceError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

const validateCollection = async (collectionId, userId) => {
  const collection = await findCollectionById(collectionId);
  if (!collection) {
    throw new ArticleServiceError("Collection not found", 404);
  }
  const collectionUserId = collection.user_id;
  if (String(collectionUserId) !== String(userId)) {
    throw new ArticleServiceError("Access denied", 403);
  }
  return collection;
};

const validateArticle = async (articleId, userId) => {
  const article = await findArticleById(articleId);
  if (!article) {
    throw new ArticleServiceError("Article not found", 404);
  }

  const collectionId = article.collection_id;
  await validateCollection(collectionId, userId);
  return article;
};

const create = async ({ userId, title, content, collectionId }) => {
  if (!userId || !title || !collectionId) {
    throw new ArticleServiceError("Missing required fields", 400);
  }

  await validateCollection(collectionId, userId);
  const article = await createArticle({ title, content, collectionId });
  const job = await articleJobService.start(article);

  return { article, processingJob: job };
};

const findByCollectionId = async (collectionId, userId) => {
  await validateCollection(collectionId, userId);
  return await findArticlesByCollectionId(collectionId);
};

const findById = async (id, userId) => validateArticle(id, userId);

const update = async (id, { title, content } = {}, userId) => {
  if (!title && !content) {
    throw new ArticleServiceError(
      "At least one field title or content is required for update",
      400,
    );
  }

  const existingArticle = await validateArticle(id, userId);
  const article = await updateArticle(id, {
    title: title ?? existingArticle.title,
    content: content ?? existingArticle.content,
  });
  const job = await articleJobService.start(article);

  return { article, processingJob: job };
};

const remove = async (id, userId) => {
  await validateArticle(id, userId);
  return await removeArticle(id);
};

module.exports = {
  ArticleServiceError,
  create,
  findByCollectionId,
  findById,
  update,
  remove,
};
