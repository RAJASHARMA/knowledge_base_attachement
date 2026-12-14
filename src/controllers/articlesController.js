const articleService = require("../services/articleService");
const {
  CreateArticleDto,
  UpdateArticleDto,
  ArticleDto,
  ArticleProcessingJobDto,
} = require("../dtos");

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
  // #swagger.tags = ['Articles']
  // #swagger.summary = 'Create an article'
  // #swagger.description = 'Create an article and queue background processing.'
  try {
    const dto = new CreateArticleDto(req.body);
    const result = await articleService.create({
      ...dto,
      userId: req.user.id,
      collectionId: Number(req.params.collectionId),
    });

    return res.status(201).json({
      success: true,
      message: "Article created successfully",
      data: new ArticleDto(result.article),
      processingJob: new ArticleProcessingJobDto(result.processingJob),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const getArticlesByCollectionId = async (req, res) => {
  // #swagger.tags = ['Articles']
  // #swagger.summary = 'List collection articles'
  // #swagger.description = 'Return articles in an owned collection.'
  try {
    const result = await articleService.findByCollectionId(
      req.params.collectionId,
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      message: "Articles retrieved successfully",
      data: result.map((article) => new ArticleDto(article)),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const findArticleById = async (req, res) => {
  // #swagger.tags = ['Articles']
  // #swagger.summary = 'Get an article'
  // #swagger.description = 'Get an article owned through its collection.'
  try {
    const result = await articleService.findById(req.params.id, req.user.id);

    return res.status(200).json({
      success: true,
      data: new ArticleDto(result),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const updateArticle = async (req, res) => {
  // #swagger.tags = ['Articles']
  // #swagger.summary = 'Update an article'
  // #swagger.description = 'Update an article and queue processing.'
  try {
    const dto = new UpdateArticleDto(req.body);
    const result = await articleService.update(req.params.id, dto, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Article updated successfully",
      data: new ArticleDto(result.article),
      processingJob: new ArticleProcessingJobDto(result.processingJob),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const removeArticle = async (req, res) => {
  // #swagger.tags = ['Articles']
  // #swagger.summary = 'Delete an article'
  // #swagger.description = 'Delete an owned article.'
  try {
    const result = await articleService.remove(req.params.id, req.user.id);
    return res.status(200).json({
      success: true,
      message: "Article deleted successfully",
      data: new ArticleDto(result),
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
