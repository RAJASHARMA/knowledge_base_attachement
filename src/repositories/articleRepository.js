const { pool } = require("../config/db");

const create = async ({ title, content, collectionId }) => {
  const result = await pool.query(
    "INSERT INTO articles (title, content, collection_id) VALUES ($1, $2, $3) RETURNING id, title, content, collection_id, word_count, attachment_count, created_at, updated_at",
    [title, content, collectionId],
  );

  return result.rows[0];
};

const findById = async (id) => {
  const result = await pool.query(
    "SELECT id, title, content, collection_id, word_count, attachment_count, created_at, updated_at FROM articles WHERE id = $1",
    [id],
  );

  return result.rows[0] || null;
};

const findByCollectionId = async (collectionId) => {
  const result = await pool.query(
    "SELECT id, title, content, collection_id, word_count, attachment_count, created_at, updated_at FROM articles WHERE collection_id = $1",
    [collectionId],
  );

  return result.rows;
};

const update = async (id, { title, content }) => {
  const result = await pool.query(
    "UPDATE articles SET title = COALESCE($1, title), content = COALESCE($2, content), updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING id, title, content, collection_id, word_count, attachment_count, created_at, updated_at",
    [title, content, id],
  );

  return result.rows[0] || null;
};

const updateMetadata = async (id, { wordCount, attachmentCount }) => {
  const result = await pool.query(
    "UPDATE articles SET word_count = $1, attachment_count = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING id, title, content, collection_id, word_count, attachment_count, created_at, updated_at",
    [wordCount, attachmentCount, id],
  );

  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query(
    "DELETE FROM articles WHERE id = $1 RETURNING id",
    [id],
  );

  return result.rows[0] || null;
};

module.exports = {
  create,
  findById,
  findByCollectionId,
  update,
  updateMetadata,
  remove,
};
