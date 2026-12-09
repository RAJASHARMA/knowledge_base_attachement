const articleService = require("../services/articleService");

const handleError = (error, res) => {
  if (error instanceof articleService.ArticleServiceError) {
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
    const result = await articleService.createArticle({
      ...req.body,
      collection_id: Number(req.params.collection_id),
    });

    return res.status(201).json({
      success: true,
      message: "Article created successfully",
      data: result,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const getArticlesByCollectionId = async (req, res) => {
  try {
    const result = await articleService.findArticlesByCollectionId(
      req.params.collection_id,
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
    const result = await articleService.findArticleById(req.params.id);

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
    const result = await articleService.updateArticle(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Article updated successfully",
      data: result,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const removeArticle = async (req, res) => {
  try {
    const result = await articleService.removeArticle(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Article deleted successfully",
      data: result,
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
};
