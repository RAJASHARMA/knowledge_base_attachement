const userModel  = require("../../models/user");
const authController = require("../../controllers/authController");


jest.mock("../../models/user", () => ({
    createUser: jest.fn(),
    findUserByEmail: jest.fn(),
    findUserById: jest.fn(),
}));

describe("Auth controller tests", () => {
    let req;
    let res;

    beforeEach(() => {
        jest.clearAllMocks();

        req = {
            body: {},
            headers: {},
            user: null
        };
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
    });
    
    describe("POST /api/auth/register", () => {
        it("should register when not registered and all information given", async () => {
            req.body = {
                name: "John Doe",
                email: "john@example.com",
                password: "password123",
            };

            userModel.findUserByEmail.mockResolvedValue(null);
            userModel.createUser.mockResolvedValue({
                id: "1",
                ...req.body,
            });

            await authController.register(req, res);

            expect(userModel.findUserByEmail).toHaveBeenCalledWith(req.body.email);
            expect(userModel.createUser).toHaveBeenCalled();
        });

        it("should not register when email already exists", () => {
        });

        it("should not register when required fields are missing", () => {
        });
    })

    describe("POST /api/auth/login", () => {
        it("should log in a registered user", () => {
        });

        it("should not log in with incorrect credentials", () => {
        });
    })

    describe("GET /api/auth/profile", () => {
        it("should return the authenticated user's profile", () => {
        });

        it("should not return profile for unauthenticated users", () => {
        });
    })
})