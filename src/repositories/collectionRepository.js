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
    "SELECT id, user_id, name, description, created_at FROM collections where user_id =  $1",
    [user_id],
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    "SELECT id, user_id, name, description, created_at from collections where id = $1",
    [id],
  );
  return result.rows[0] || null;
};

const update = async (id, { name, description }) => {
  const result = await pool.query(
    "UPDATE collections SET name = $1, description = $2 WHERE id = $3 RETURNING id, user_id, name, description, created_at",
    [name, description, id],
  );
  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query(
    "DELETE FROM collections WHERE id = $1 RETURNING id",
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
