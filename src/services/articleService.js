const {
  createArticle,
  findArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
} = require("../models/article");

class ArticleServiceError extends Error {
  constructor(message, statusCode = 400, code) {
    super(message);
    this.name = "ArticleServiceError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

const create = async ({ user_id, title, content, collection_id }) => {
  return await createArticle({ user_id, title, content, collection_id });
};

const findByCollectionId = async (collection_id) => {
  return await findArticlesByCollectionId(collection_id);
};

const findById = async (id) => {
  return await findArticleById(id);
};

const update = async (id, { title, content }) => {
  return await updateArticle(id, { title, content });
};

const remove = async (id) => {
  return await removeArticle(id);
};

module.exports = {
  ArticleServiceError,
  createArticle,
  findArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
};
