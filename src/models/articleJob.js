const articleJobRepository = require("../repositories/articleJobRepository");

const createArticleJob = (articleId) => articleJobRepository.create(articleId);

const markArticleJobProcessing = (jobId) =>
  articleJobRepository.markProcessing(jobId);

const markArticleJobCompleted = (jobId, wordCount, attachmentCount) =>
  articleJobRepository.markCompleted(jobId, wordCount, attachmentCount);

const markArticleJobFailed = (jobId, errorMessage) =>
  articleJobRepository.markFailed(jobId, errorMessage);

const findArticleJobById = (jobId) => articleJobRepository.findById(jobId);

module.exports = {
  createArticleJob,
  markArticleJobProcessing,
  markArticleJobCompleted,
  markArticleJobFailed,
  findArticleJobById,
};
