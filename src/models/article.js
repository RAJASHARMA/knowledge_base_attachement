const {
  create,
  findByCollectionId,
  findById,
  update,
  remove,
} = require("../repositories/articleRepository");

const createArticle = ({ title, content, collectionId }) =>
  create({ title, content, collectionId });

const findArticlesByCollectionId = (collectionId) =>
  findByCollectionId(collectionId);

const findArticleById = (id) => findById(id);

const updateArticle = (id, { title, content }) =>
  update(id, { title, content });

const removeArticle = (id) => remove(id);

module.exports = {
  createArticle,
  findArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
};
