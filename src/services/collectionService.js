const {
  createCollection,
  findCollectionsByUserId,
  findCollectionById,
  updateCollection,
  removeCollection,
} = require("../models/collections");

class CollectionServiceError extends Error {
  constructor(message, statusCode = 400, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

const create = async ({ name, description, user_id } = {}) => {
  if (!name || !user_id) {
    throw new CollectionServiceError(
      "Collection name and authenticated user are required",
      400,
    );
  }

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
