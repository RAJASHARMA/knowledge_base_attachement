const {
  create,
  findByCollectionId,
  findById,
  update,
  remove,
} = require("../repositories/articleRepository");

class ArticleServiceError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

const createArticle = async ({ title, content, collection_id }) => {
  if (!title || !content || !collection_id) {
    throw new ArticleServiceError(
      "Title, content and collection ID are required",
      400,
    );
  }

  return await create({ title, content, collection_id });
};

const findArticlesByCollectionId = async (collection_id) => {
  if (!collection_id) {
    throw new ArticleServiceError("Collection ID is required", 400);
  }

  return await findByCollectionId(collection_id);
};

const findArticleById = async (id) => {
  const article = await findById(id);

  if (!article) {
    throw new ArticleServiceError("Article not found", 404);
  }

  return article;
};

const updateArticle = async (id, { title, content }) => {
  const article = await update(id, { title, content });

  if (!article) {
    throw new ArticleServiceError("Article not found", 404);
  }

  return article;
};

const removeArticle = async (id) => {
  const article = await remove(id);

  if (!article) {
    throw new ArticleServiceError("Article not found", 404);
  }

  return article;
};

module.exports = {
  ArticleServiceError,
  createArticle,
  findArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
};
