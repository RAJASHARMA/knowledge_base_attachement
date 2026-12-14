const {
  create,
  findById,
  findByArticleId,
  remove,
} = require("../repositories/attachmentRepository");

const createAttachment = ({
  filename,
  storagePath,
  mimeType,
  size,
  articleId,
}) =>
  create({
    filename,
    storagePath,
    mimeType,
    size,
    articleId,
  });

const findAttachmentsByArticleId = (articleId) => findByArticleId(articleId);

const findAttachmentById = (id) => findById(id);

const removeAttachment = (id) => remove(id);

module.exports = {
  createAttachment,
  findAttachmentsByArticleId,
  findAttachmentById,
  removeAttachment,
};
