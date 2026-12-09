const {
  createAttachment,
  findAttachmentsByArticleId,
  findAttachmentById,
  removeAttachment,
} = require("../models/attachment");

const create = async ({ user_id, filename, filepath, article_id }) => {
  return await createAttachment({ user_id, filename, filepath, article_id });
};

const findByArticleId = async (article_id) => {
  return await findAttachmentsByArticleId(article_id);
};

const findById = async (id) => {
  return await findAttachmentById(id);
};

const remove = async (id) => {
  return await removeAttachment(id);
};

const download = async (id) => {
  const attachment = await findAttachmentById(id);
  if (!attachment) {
    throw new Error("Attachment not found");
  }
  return attachment;
};

module.exports = {
  create,
  findByArticleId,
  findById,
  remove,
  download,
};
