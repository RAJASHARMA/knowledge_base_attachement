const collectionService = require("../services/collectionService");
const {
  CreateCollectionDto,
  UpdateCollectionDto,
  CollectionDto,
} = require("../dtos");

const createCollection = async (req, res) => {
  // #swagger.tags = ['Collections']
  // #swagger.summary = 'Create a collection'
  // #swagger.description = 'Create a collection owned by the authenticated user.'
  try {
    const body = req.body || {};
    console.log("Request body:", body);

    const dto = new CreateCollectionDto(body);

    if (!dto.name) {
      return res.status(400).json({
        success: false,
        message: "Collection name is required",
      });
    }

    const collection = await collectionService.create({
      ...dto,
      userId: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Collection created successfully",
      data: new CollectionDto(collection),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const getCollectionsByUserId = async (req, res) => {
  // #swagger.tags = ['Collections']
  // #swagger.summary = 'List active collections'
  // #swagger.description = 'Return collections owned by the authenticated user.'
  try {
    // const { user_id } = req.params;
    const collections = await collectionService.findByUserId(req.user.id);
    return res.status(200).json({
      success: true,
      message: "Collections retrieved successfully",
      data: collections.map((collection) => new CollectionDto(collection)),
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
  // #swagger.tags = ['Collections']
  // #swagger.summary = 'Update a collection'
  // #swagger.description = 'Update an active collection owned by the authenticated user.'
  try {
    const { id } = req.params;
    const dto = new UpdateCollectionDto(req.body);
    const collection = await collectionService.update(id, dto, req.user.id);
    return res.status(200).json({
      success: true,
      message: "Collection updated successfully",
      data: new CollectionDto(collection),
    });
  } catch (error) {
    return handleError(error, res);
  }
};

const deleteCollection = async (req, res) => {
  // #swagger.tags = ['Collections']
  // #swagger.summary = 'Soft-delete a collection'
  // #swagger.description = 'Set deletedAt without physically removing the collection.'
  try {
    const { id } = req.params;
    const collection = await collectionService.remove(id, req.user.id);
    return res.status(200).json({
      success: true,
      message: "Collection deleted successfully",
      data: new CollectionDto(collection),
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
