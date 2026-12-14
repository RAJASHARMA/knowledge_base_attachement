const articleJobService = require("../services/articleJobService");
const { ArticleProcessingJobDto } = require("../dtos");

const handleError = (error, res) => {
  if (error instanceof articleJobService.ArticleJobServiceError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  console.error("Article job controller error:", error);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

const getArticleJobStatus = async (req, res) => {
  // #swagger.tags = ['Jobs']
  // #swagger.summary = 'Get article processing job status'
  // #swagger.description = 'Return the status of an article processing job.'
  try {
    const job = await articleJobService.findStatus(
      req.params.articleId,
      req.params.jobId,
      req.user.id,
    );

    return res.status(200).json({
      success: true,
      data: new ArticleProcessingJobDto(job),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

module.exports = {
  getArticleJobStatus,
};
