const articleService = require("../services/articleService");

const createArticle = async (req, res) => {
  try {
    const result = await articleService.createArticle(req.body);

    return res.status(201).json({
      success: true,
      message: "Article created successfully",
      data: result,
    });
  } catch (error) {
    if (error instanceof articleService.ArticleServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Create Article error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getArticlesByCollectionId = async (req, res) => {
  try {
    const { collection_id } = req.params;
    if (!collection_id) {
      return res.status(400).json({
        success: false,
        message: "Collection ID is required",
      });
    }
    const result =
      await articleService.findArticleByCollectionId(collection_id);

    return res.status(200).json({
      success: true,
      message: "Articles retrieved successfully",
      data: result,
    });
  } catch (error) {
    if (error instanceof articleService.ArticleServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Get Articles by Collection ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
