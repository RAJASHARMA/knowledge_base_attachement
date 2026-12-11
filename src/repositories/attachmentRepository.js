const { pool } = require("../config/db");

const create = async ({
  filename,
  storage_path,
  mime_type,
  size,
  article_id,
}) => {
  const result = await pool.query(
    "INSERT INTO attachments (filename, storage_path, mime_type, size, article_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, filename, storage_path, mime_type, size, article_id, uploaded_at",
    [filename, storage_path, mime_type, size, article_id],
  );
  return result.rows[0];
};

const findByArticleId = async (article_id) => {
  const result = await pool.query(
    "SELECT id, filename, storage_path, mime_type, size, uploaded_at FROM attachments WHERE article_id = $1 ORDER BY uploaded_at DESC",
    [article_id],
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    "SELECT id, filename, storage_path, mime_type, size, article_id, uploaded_at FROM attachments WHERE id = $1",
    [id],
  );
  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query(
    "DELETE FROM attachments WHERE id = $1 RETURNING id, filename, storage_path, mime_type, size, article_id, uploaded_at",
    [id],
  );
  return result.rows[0] || null;
};

module.exports = {
  create,
  findByArticleId,
  findById,
  remove,
};
