const collectionRepository = require("../repositories/collectionRepository");

const createCollection = (collection) =>
  collectionRepository.create(collection);
const findCollectionsByUserId = (user_id) =>
  collectionRepository.findByUserId(user_id);
const findCollectionById = (id) => collectionRepository.findById(id);
const updateCollection = (id, collection) =>
  collectionRepository.update(id, collection);
const removeCollection = (id) => collectionRepository.remove(id);

module.exports = {
  createCollection,
  findCollectionsByUserId,
  findCollectionById,
  updateCollection,
  removeCollection,
};
