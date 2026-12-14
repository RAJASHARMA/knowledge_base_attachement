const path = require("path");
const { Worker } = require("worker_threads");
const {
  createArticleJob,
  markArticleJobProcessing,
  markArticleJobCompleted,
  markArticleJobFailed,
  findArticleJobById,
} = require("../models/articleJob");
const articleRepository = require("../repositories/articleRepository");
const attachmentRepository = require("../repositories/attachmentRepository");
const collectionRepository = require("../repositories/collectionRepository");

class ArticleJobServiceError extends Error {
  constructor(message, statusCode = 400, code) {
    super(message);
    this.name = "ArticleJobServiceError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

const start = async (article) => {
  const job = await createArticleJob(article.id);

  const run = async () => {
    await markArticleJobProcessing(job.id);

    const attachments = await attachmentRepository.findByArticleId(article.id);

    const worker = new Worker(
      path.join(__dirname, "../workers/articleProcessingWorker.js"),
      {
        workerData: {
          content: article.content,
          attachmentCount: attachments.length,
        },
      },
    );

    worker.once("message", async (result) => {
      try {
        await articleRepository.updateMetadata(article.id, {
          wordCount: result.wordCount,
          attachmentCount: result.attachmentCount,
        });
        await markArticleJobCompleted(
          job.id,
          result.wordCount,
          result.attachmentCount,
        );
      } catch (error) {
        await markArticleJobFailed(job.id, error.message);
      }
    });

    worker.once("error", async (error) => {
      await markArticleJobFailed(job.id, error.message);
    });

    worker.once("exit", (code) => {
      if (code !== 0) {
        markArticleJobFailed(job.id, `Worker stopped with exit code ${code}`);
      }
    });
  };

  run().catch((error) => {
    markArticleJobFailed(job.id, error.message);
  });

  return job;
};

const startByArticleId = async (articleId) => {
  const article = await articleRepository.findById(articleId);
  if (!article) {
    throw new ArticleJobServiceError("Article not found", 404);
  }
  return start(article);
};

const findStatus = async (articleId, jobId, userId) => {
  const article = await articleRepository.findById(articleId);
  if (!article) {
    throw new ArticleJobServiceError("Article not found", 404);
  }

  const collectionId = article.collection_id;
  const collection = await collectionRepository.findById(collectionId);
  const collectionUserId = collection?.user_id;
  if (!collection || String(collectionUserId) !== String(userId)) {
    throw new ArticleJobServiceError("Access denied", 403);
  }

  const job = await findArticleJobById(jobId);
  const jobArticleId = job?.article_id;
  if (!job || String(jobArticleId) !== String(articleId)) {
    throw new ArticleJobServiceError("Processing job not found", 404);
  }

  return job;
};

module.exports = {
  ArticleJobServiceError,
  start,
  startByArticleId,
  findStatus,
};
