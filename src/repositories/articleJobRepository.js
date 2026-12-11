const { pool } = require("../config/db");

const create = async (article_id) => {
  const result = await pool.query(
    `INSERT INTO article_processing_jobs (article_id, status)
     VALUES ($1, 'PENDING')
     returning id, article_id, status, word_count, attachment_count, error_message, created_at, started_at, completed_at, updated_at`,
    [article_id],
  );
  return result.rows[0];
};

const markProcessing = async (id) => {
  const result = await pool.query(
    `UPDATE article_processing_jobs
     SET status = 'PROCESSING', started_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
     WHERE id = $1
     returning id, article_id, status, word_count, attachment_count, error_message, created_at, started_at, completed_at, updated_at`,
    [id],
  );
  return result.rows[0] || null;
};

const markCompleted = async (id, word_count, attachment_count) => {
  const result = await pool.query(
    `UPDATE article_processing_jobs
     SET status = 'COMPLETED', word_count = $2, attachment_count = $3,
         error_message = NULL, completed_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
     WHERE id = $1
     returning id, article_id, status, word_count, attachment_count, error_message, created_at, started_at, completed_at, updated_at`,
    [id, word_count, attachment_count],
  );
  return result.rows[0] || null;
};

const markFailed = async (id, errorMessage) => {
  const result = await pool.query(
    `UPDATE article_processing_jobs
     SET status = 'FAILED', error_message = $2,
         completed_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
     WHERE id = $1
     returning id, article_id, status, word_count, attachment_count, error_message, created_at, started_at, completed_at, updated_at`,
    [id, errorMessage],
  );
  return result.rows[0] || null;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT id, article_id, status, word_count, attachment_count, error_message,
            created_at, started_at, completed_at, updated_at
     FROM article_processing_jobs
     WHERE id = $1`,
    [id],
  );
  return result.rows[0] || null;
};

module.exports = {
  create,
  markProcessing,
  markCompleted,
  markFailed,
  findById,
};
