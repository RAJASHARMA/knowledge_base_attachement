const {
  create,
  findById,
  findByArticleId,
  remove,
} = require("../repositories/attachmentRepository");

const createAttachment = ({ filename, filepath, mimetype, size, article_id }) =>
  create({
    filename,
    filepath,
    mimetype,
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
