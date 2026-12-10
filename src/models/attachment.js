const {
  create,
  findById,
  findByArticleId,
  remove,
} = require("../repositories/attachmentRepository");

const createAttachment = ({
  filename,
  storage_path,
  mime_type,
  size,
  article_id,
}) =>
  create({
    filename,
    storage_path,
    mime_type,
    size,
    article_id,
  });

const findAttachmentsByArticleId = (article_id) => findByArticleId(article_id);

const findAttachmentById = (id) => findById(id);

const removeAttachment = (id) => remove(id);

module.exports = {
  createAttachment,
  findAttachmentsByArticleId,
  findAttachmentById,
  removeAttachment,
};
