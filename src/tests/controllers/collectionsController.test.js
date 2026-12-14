const collectionService = require("../../services/collectionService");
const collectionController = require("../../controllers/collectionsController");

jest.mock("../../services/collectionService", () => {
  class CollectionServiceError extends Error {
    constructor(message, statusCode = 400) {
      super(message);
      this.statusCode = statusCode;
    }
  }

  return {
    CollectionServiceError,
    create: jest.fn(),
    findByUserId: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };
});

const createResponse = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn().mockReturnThis(),
});

describe("Collection controller flow", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("creates a collection and returns a CollectionDto", async () => {
    const req = {
      body: { name: "Engineering", description: "Technical notes" },
      user: { id: 1 },
    };
    const res = createResponse();

    collectionService.create.mockResolvedValue({
      id: "10",
      user_id: "1",
      name: "Engineering",
      description: "Technical notes",
      created_at: "2026-12-14T00:00:00.000Z",
      updated_at: "2026-12-14T00:00:00.000Z",
      deleted_at: null,
    });

    await collectionController.createCollection(req, res);

    expect(collectionService.create).toHaveBeenCalledWith({
      name: "Engineering",
      description: "Technical notes",
      userId: 1,
    });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: true,
        data: expect.objectContaining({
          id: "10",
          userId: "1",
          name: "Engineering",
        }),
      }),
    );
  });

  it("rejects collection creation without a name", async () => {
    const req = { body: {}, user: { id: 1 } };
    const res = createResponse();

    await collectionController.createCollection(req, res);

    expect(collectionService.create).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it("lists collections and maps them to DTOs", async () => {
    const req = { user: { id: 1 } };
    const res = createResponse();

    collectionService.findByUserId.mockResolvedValue([
      {
        id: "10",
        user_id: "1",
        name: "Engineering",
        description: null,
        created_at: "2026-12-14T00:00:00.000Z",
        updated_at: "2026-12-14T00:00:00.000Z",
        deleted_at: null,
      },
    ]);

    await collectionController.getCollectionsByUserId(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        data: [expect.objectContaining({ id: "10", name: "Engineering" })],
      }),
    );
  });

  it("updates a collection for the authenticated user", async () => {
    const req = {
      params: { id: "10" },
      body: { name: "Updated name", description: "Updated" },
      user: { id: 1 },
    };
    const res = createResponse();

    collectionService.update.mockResolvedValue({
      id: "10",
      user_id: "1",
      name: "Updated name",
      description: "Updated",
      deleted_at: null,
    });

    await collectionController.updateCollection(req, res);

    expect(collectionService.update).toHaveBeenCalledWith(
      "10",
      expect.objectContaining({ name: "Updated name", description: "Updated" }),
      1,
    );
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it("soft-deletes a collection", async () => {
    const req = { params: { id: "10" }, user: { id: 1 } };
    const res = createResponse();

    collectionService.remove.mockResolvedValue({
      id: "10",
      user_id: "1",
      name: "Engineering",
      deleted_at: "2026-12-14T00:00:00.000Z",
    });

    await collectionController.deleteCollection(req, res);

    expect(collectionService.remove).toHaveBeenCalledWith("10", 1);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it("returns 403 when collection service rejects ownership", async () => {
    const req = {
      params: { id: "10" },
      body: { name: "New name" },
      user: { id: 1 },
    };
    const res = createResponse();

    collectionService.update.mockRejectedValue(
      new collectionService.CollectionServiceError("Access denied", 403),
    );

    await collectionController.updateCollection(req, res);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Access denied",
    });
  });
});
