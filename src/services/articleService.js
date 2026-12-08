const {
  create,
  findByCollectionId,
  findById,
  update,
  remove,
} = require("../repositories/articleRepository");

const createArticle = async ({ user_id, title, content, collection_id }) => {
  return await create({ user_id, title, content, collection_id });
};

const findArticlesByCollectionId = async (collection_id) => {
  return await findByCollectionId(collection_id);
};

const findArticleById = async (id) => {
  return await findById(id);
};

const updateArticle = async (id, { title, content }) => {
  return await update(id, { title, content });
};

const removeArticle = async (id) => {
  return await remove(id);
};

module.exports = {
  createArticle,
  findArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
};
