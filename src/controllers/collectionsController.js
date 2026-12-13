const collectionService = require("../services/collectionService");

const createCollection = async (req, res) => {
  try {
    const body = req.body || {};
    console.log("Request body:", body);

    if (!body.name || !body.name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Collection name is required",
      });
    }

    const collection = await collectionService.create({
      name: body.name.trim(),
      description: body.description,
      user_id: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Collection created successfully",
      data: collection,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error creating collection: " + error.message,
      data: error,
    });
  }
};

const getCollectionsByUserId = async (req, res) => {
  try {
    // const { user_id } = req.params;
    const collections = await collectionService.findByUserId(req.user.id);
    return res.status(200).json({
      success: true,
      message: "Collections retrieved successfully",
      data: collections,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error retrieving collections",
      data: error,
    });
  }
};

const updateCollection = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const collection = await collectionService.update(
      id,
      {
        name,
        description,
      },
      req.user.id,
    );
    return res.status(200).json({
      success: true,
      message: "Collection updated successfully",
      data: collection,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const deleteCollection = async (req, res) => {
  try {
    const { id } = req.params;
    const collection = await collectionService.remove(id, req.user.id);
    return res.status(200).json({
      success: true,
      message: "Collection deleted successfully",
      data: collection,
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const handleError = (error, res) => {
  if (error instanceof collectionService.CollectionServiceError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

module.exports = {
  createCollection,
  getCollectionsByUserId,
  updateCollection,
  deleteCollection,
};
