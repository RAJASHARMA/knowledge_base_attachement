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

const create = async ({ name, description, userId } = {}) => {
  if (!name || !userId) {
    throw new CollectionServiceError(
      "Collection name and authenticated user are required",
      400,
    );
  }

  return await createCollection({ name, description, userId });
};

const findByUserId = async (userId) => {
  return await findCollectionsByUserId(userId);
};

const validateOwnership = async (id, userId) => {
  const collection = await findCollectionById(id);
  if (!collection) {
    throw new CollectionServiceError("Collection not found", 404);
  }
  const collectionUserId = collection.user_id;
  if (String(collectionUserId) !== String(userId)) {
    throw new CollectionServiceError("Access denied", 403);
  }
  return collection;
};

const findById = async (id, userId) => {
  return await validateOwnership(id, userId);
};

const update = async (id, { name, description }, userId) => {
  await validateOwnership(id, userId);
  return await updateCollection(id, { name, description });
};

const remove = async (id, userId) => {
  await validateOwnership(id, userId);
  return await removeCollection(id);
};

module.exports = {
  CollectionServiceError,
  create,
  findByUserId,
  findById,
  update,
  remove,
};
