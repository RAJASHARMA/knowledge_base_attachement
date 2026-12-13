const path = require("path");
const { Worker } = require("worker_threads");
const articleJobRepository = require("../repositories/articleJobRepository");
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
  const job = await articleJobRepository.create(article.id);

  const run = async () => {
    await articleJobRepository.markProcessing(job.id);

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
          word_count: result.wordCount,
          attachment_count: result.attachmentCount,
        });
        await articleJobRepository.markCompleted(
          job.id,
          result.wordCount,
          result.attachmentCount,
        );
      } catch (error) {
        await articleJobRepository.markFailed(job.id, error.message);
      }
    });

    worker.once("error", async (error) => {
      await articleJobRepository.markFailed(job.id, error.message);
    });

    worker.once("exit", (code) => {
      if (code !== 0) {
        articleJobRepository.markFailed(
          job.id,
          `Worker stopped with exit code ${code}`,
        );
      }
    });
  };

  run().catch((error) => {
    articleJobRepository.markFailed(job.id, error.message);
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

  const collection = await collectionRepository.findById(article.collection_id);
  if (!collection || String(collection.user_id) !== String(userId)) {
    throw new ArticleJobServiceError("Access denied", 403);
  }

  const job = await articleJobRepository.findById(jobId);
  if (!job || String(job.article_id) !== String(articleId)) {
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
