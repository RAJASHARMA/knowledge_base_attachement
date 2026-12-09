const { pool } = require("../config/db");

const create = async ({ title, content, collection_id }) => {
  const result = await pool.query(
    "INSERT into articles (title, content, collection_id) values ($1, $2, $3) returning id, title, content, collection_id, created_at",
    [title, content, collection_id],
  );

  return result.rows[0];
};

const findById = async (id) => {
  const result = await pool.query(
    "SELECT id, title, content, collection_id, created_at from articles where id = $1",
    [id],
  );

  return result.rows[0] || null;
};

const findByCollectionId = async (collection_id) => {
  const result = await pool.query(
    "SELECT id, title, content, collection_id, created_at from articles where collection_id = $1",
    [collection_id],
  );

  return result.rows;
};

const update = async (id, { title, content }) => {
  const result = await pool.query(
    "UPDATE articles SET title = $1, content = $2 where id = $3 returning id, title, content, collection_id, created_at",
    [title, content, id],
  );

  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query(
    "DELETE from articles where id = $1 returning id",
    [id],
  );

  return result.rows[0] || null;
};

module.exports = {
  create,
  findById,
  findByCollectionId,
  update,
  remove,
};
