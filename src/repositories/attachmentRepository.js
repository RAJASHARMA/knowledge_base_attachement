const { pool } = require("../config/db");

const create = async ({ filename, filepath, mimetype, size, article_id }) => {
  const result = await pool.query(
    "INSERT INTO attachments (filename, filepath, mimetype, size, article_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, filename, filepath, mimetype, size, article_id",
    [filename, filepath, mimetype, size, article_id],
  );
  return result.rows[0];
};

const findByArticleId = async (article_id) => {
  const result = await pool.query(
    "SELECT id, filename, filepath, mimetype, size FROM attachments WHERE article_id = $1",
    [article_id],
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    "SELECT id, filename, filepath, mimetype, size FROM attachments WHERE id = $1",
    [id],
  );
  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query(
    "DELETE FROM attachments WHERE id = $1 RETURNING id",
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
