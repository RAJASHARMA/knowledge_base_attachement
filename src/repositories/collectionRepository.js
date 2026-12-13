const { pool } = require("../config/db");

const create = async ({ user_id, name, description }) => {
  const result = await pool.query(
    "INSERT INTO collections (user_id, name, description) VALUES ($1, $2, $3) RETURNING id, user_id, name, description, created_at",
    [user_id, name, description],
  );
  return result.rows[0];
};

const findByUserId = async (user_id) => {
  const result = await pool.query(
    "SELECT id, user_id, name, description, created_at, deleted_at FROM collections WHERE user_id = $1 AND deleted_at IS NULL",
    [user_id],
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    "SELECT id, user_id, name, description, created_at, deleted_at FROM collections WHERE id = $1 AND deleted_at IS NULL",
    [id],
  );
  return result.rows[0] || null;
};

const update = async (id, { name, description }) => {
  const result = await pool.query(
    "UPDATE collections SET name = $1, description = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 AND deleted_at IS NULL RETURNING id, user_id, name, description, created_at, updated_at, deleted_at",
    [name, description, id],
  );
  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query(
    "UPDATE collections SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = $1 AND deleted_at IS NULL RETURNING id, user_id, name, description, created_at, updated_at, deleted_at",
    [id],
  );
  return result.rows[0] || null;
};

module.exports = {
  create,
  findByUserId,
  findById,
  update,
  remove,
};
