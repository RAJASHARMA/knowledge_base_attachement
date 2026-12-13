const articleService = require("../services/articleService");
const articleJobService = require("../services/articleJobService");

const handleError = (error, res) => {
  if (
    error instanceof articleService.ArticleServiceError ||
    error instanceof articleJobService.ArticleJobServiceError
  ) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  console.error("Article controller error:", error);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

const createArticle = async (req, res) => {
  try {
    const result = await articleService.create({
      ...req.body,
      user_id: req.user.id,
      collection_id: Number(req.params.collection_id),
    });

    return res.status(201).json({
      success: true,
      message: "Article created successfully",
      data: result.article,
      processingJob: result.processingJob,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const getArticlesByCollectionId = async (req, res) => {
  try {
    const result = await articleService.findByCollectionId(
      req.params.collection_id,
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      message: "Articles retrieved successfully",
      data: result,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const findArticleById = async (req, res) => {
  try {
    const result = await articleService.findById(req.params.id, req.user.id);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const updateArticle = async (req, res) => {
  try {
    const result = await articleService.update(
      req.params.id,
      req.body || {},
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      message: "Article updated successfully",
      data: result.article,
      processingJob: result.processingJob,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const removeArticle = async (req, res) => {
  try {
    const result = await articleService.remove(req.params.id, req.user.id);
    return res.status(200).json({
      success: true,
      message: "Article deleted successfully",
      data: result,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const getArticleJobStatus = async (req, res) => {
  try {
    const job = await articleJobService.findStatus(
      req.params.article_id,
      req.params.job_id,
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

module.exports = {
  createArticle,
  getArticlesByCollectionId,
  findArticleById,
  updateArticle,
  removeArticle,
  getArticleJobStatus,
};
