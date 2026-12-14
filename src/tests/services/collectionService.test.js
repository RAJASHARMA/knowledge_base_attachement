const collectionModel = require("../../models/collections");
const collectionService = require("../../services/collectionService");

jest.mock("../../models/collections", () => ({
  createCollection: jest.fn(),
  findCollectionsByUserId: jest.fn(),
  findCollectionById: jest.fn(),
  updateCollection: jest.fn(),
  removeCollection: jest.fn(),
}));

describe("Collection service flow", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("creates a collection for the authenticated user", async () => {
    const input = {
      name: "Engineering",
      description: "Technical notes",
      userId: 1,
    };
    const collection = { id: "10", user_id: "1", ...input };
    collectionModel.createCollection.mockResolvedValue(collection);

    await expect(collectionService.create(input)).resolves.toEqual(collection);
    expect(collectionModel.createCollection).toHaveBeenCalledWith({
      name: "Engineering",
      description: "Technical notes",
      userId: 1,
    });
  });

  it("rejects collection creation without required fields", async () => {
    await expect(
      collectionService.create({ name: "Engineering" }),
    ).rejects.toMatchObject({
      message: "Collection name and authenticated user are required",
      statusCode: 400,
    });
  });

  it("lists collections for the authenticated user", async () => {
    const collections = [{ id: "10", user_id: "1", name: "Engineering" }];
    collectionModel.findCollectionsByUserId.mockResolvedValue(collections);

    await expect(collectionService.findByUserId(1)).resolves.toEqual(
      collections,
    );
    expect(collectionModel.findCollectionsByUserId).toHaveBeenCalledWith(1);
  });

  it("updates only a collection owned by the authenticated user", async () => {
    collectionModel.findCollectionById.mockResolvedValue({
      id: "10",
      user_id: "1",
      name: "Old name",
    });
    collectionModel.updateCollection.mockResolvedValue({
      id: "10",
      user_id: "1",
      name: "New name",
      description: "Updated",
    });

    await expect(
      collectionService.update(
        "10",
        { name: "New name", description: "Updated" },
        1,
      ),
    ).resolves.toMatchObject({ name: "New name" });
  });

  it("returns 403 when updating another user's collection", async () => {
    collectionModel.findCollectionById.mockResolvedValue({
      id: "10",
      user_id: "2",
    });

    await expect(
      collectionService.update("10", { name: "New name" }, 1),
    ).rejects.toMatchObject({ message: "Access denied", statusCode: 403 });

    expect(collectionModel.updateCollection).not.toHaveBeenCalled();
  });

  it("returns 404 when a collection does not exist", async () => {
    collectionModel.findCollectionById.mockResolvedValue(null);

    await expect(collectionService.findById("10", 1)).rejects.toMatchObject({
      message: "Collection not found",
      statusCode: 404,
    });
  });

  it("soft-deletes only a collection owned by the authenticated user", async () => {
    collectionModel.findCollectionById.mockResolvedValue({
      id: "10",
      user_id: "1",
      deleted_at: null,
    });
    collectionModel.removeCollection.mockResolvedValue({
      id: "10",
      user_id: "1",
      deleted_at: new Date("2026-12-14T00:00:00.000Z"),
    });

    await expect(collectionService.remove("10", 1)).resolves.toMatchObject({
      id: "10",
      deleted_at: expect.any(Date),
    });
    expect(collectionModel.removeCollection).toHaveBeenCalledWith("10");
  });
});
