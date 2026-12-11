const {
  createArticle,
  findArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
} = require("../models/article");
const articleJobService = require("./articleJobService");

class ArticleServiceError extends Error {
  constructor(message, statusCode = 400, code) {
    super(message);
    this.name = "ArticleServiceError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

const create = async ({ user_id, title, content, collection_id }) => {
  if (!user_id || !title || !collection_id) {
    throw new ArticleServiceError("Missing required fields", 400);
  }

  const article = await createArticle({ title, content, collection_id });
  const job = await articleJobService.start(article);

  return { article, processingJob: job };
};

const findByCollectionId = async (collection_id) =>
  await findArticlesByCollectionId(collection_id);

const findById = async (id) => await findArticleById(id);

const update = async (id, { title, content } = {}) => {
  if (!title && !content) {
    throw new ArticleServiceError(
      "At least one field title or content is required for update",
      400,
    );
  }

  const existingArticle = await findArticleById(id);
  if (!existingArticle) {
    throw new ArticleServiceError("Article not found", 404);
  }

  const article = await updateArticle(id, {
    title: title ?? existingArticle.title,
    content: content ?? existingArticle.content,
  });
  const job = await articleJobService.start(article);

  return { article, processingJob: job };
};

const remove = async (id) => await removeArticle(id);

module.exports = {
  ArticleServiceError,
  create,
  findByCollectionId,
  findById,
  update,
  remove,
};
