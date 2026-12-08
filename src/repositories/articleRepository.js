const { pool } = require("../config/db");

const create = ({ user_id, title, content, collection_id }) => {
  const result = pool.query(
    "INSERT into articles (user_id, title, content, collection_id) values ($1, $2, $3, $4) returning id, user_id, title, content, collection_id, created_at",
    [user_id, title, content, collection_id],
  );
  return result.rows[0];
};

const findById = (id) => {
  const result = pool.query(
    "SELECT id, user_id, title, content, collection_id, created_at from articles where id = $1",
    [id],
  );
  return result.rows[0] || null;
};

const findByCollectionId = (collection_id) => {
  const result = pool.query(
    "SELECT id, user_id, title, content, collection_id, created_at from articles where collection_id = $1",
    [collection_id],
  );
  return result.rows;
};

const update = (id, { title, content }) => {
  const result = pool.query(
    "UPDATE articles SET title = $1, content = $2 where id = $3 returning id, user_id, title, content, collection_id, created_at",
    [title, content, id],
  );
  return result.rows[0] || null;
};

const remove = (id) => {
  const result = pool.query("DELETE from articles where id = $1 returning id", [
    id,
  ]);
  return result.rows[0] || null;
};
