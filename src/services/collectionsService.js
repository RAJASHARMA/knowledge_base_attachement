const {
  createCollection,
  findCollectionsByUserId,
  findCollectionById,
  updateCollection,
  removeCollection,
} = require("../models/collections");

const create = async ({ name, description, user_id }) => {
  return await createCollection({ name, description, user_id });
};

const findByUserId = async (user_id) => {
  return await findCollectionsByUserId(user_id);
};

const findById = async (id) => {
  return await findCollectionById(id);
};

const update = async (id, { name, description }) => {
  return await updateCollection(id, { name, description });
};

const remove = async (id) => {
  return await removeCollection(id);
};

module.exports = {
  create,
  findByUserId,
  findById,
  update,
  remove,
};
