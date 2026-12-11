const {
  create,
  findByCollectionId,
  findById,
  update,
  remove,
} = require("../repositories/articleRepository");

const createArticle = ({ title, content, collection_id }) =>
  create({ title, content, collection_id });

const findArticlesByCollectionId = (collection_id) =>
  findByCollectionId(collection_id);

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
