const authService = require("../services/authService");
const { RegisterDto, LoginDto, UserDto } = require("../dtos");

const register = async (req, res) => {
  // #swagger.tags = ['Authentication']
  // #swagger.summary = 'Register a user'
  // #swagger.description = 'Create a new user account.'
  try {
    const registerDto = new RegisterDto(req.body);
    const result = await authService.register(registerDto);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        user: new UserDto(result.user),
        token: result.token,
      },
    });
  } catch (error) {
    if (error instanceof authService.AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const login = async (req, res) => {
  // #swagger.tags = ['Authentication']
  // #swagger.summary = 'Log in'
  // #swagger.description = 'Authenticate a user and return a JWT.'
  try {
    const dto = new LoginDto(req.body);
    const result = await authService.login(dto);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: new UserDto(result.user),
        token: result.token,
      },
    });
  } catch (error) {
    if (error instanceof authService.AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getProfile = async (req, res) => {
  // #swagger.tags = ['Authentication']
  // #swagger.summary = 'Get authenticated user profile'
  // #swagger.description = 'Return the profile of the authenticated user.'
  try {
    const user = await authService.getProfile(req.user.id);
    const userDto = new UserDto(user);

    return res.status(200).json({
      success: true,
      data: userDto,
    });
  } catch (error) {
    if (error instanceof authService.AuthServiceError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  register,
  login,
  getProfile,
};
