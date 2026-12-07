const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { createUser, findUserByEmail, findUserById } = require("../models/user");

class AuthServiceError extends Error {
  constructor(message, statusCode = 400, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

const generateToken = (userId) => {
  return jwt.sign({ sub: String(userId) }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });
};

const register = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new AuthServiceError("Name, email and password are required", 400);
  }

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedName || normalizedName.length > 100) {
    throw new AuthServiceError(
      "Name must be between 1 and 100 characters",
      400,
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new AuthServiceError("Invalid email address", 400);
  }

  if (password.length < 8 || password.length > 72) {
    throw new AuthServiceError(
      "Password must be between 8 and 72 characters",
      400,
    );
  }

  const existingUser = await findUserByEmail(normalizedEmail);

  if (existingUser) {
    throw new AuthServiceError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await createUser({
    name: normalizedName,
    email: normalizedEmail,
    passwordHash,
  });

  const token = generateToken(user.id);

  return {
    user,
    token,
  };
};

const login = async ({ email, password }) => {
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    throw new AuthServiceError("Email and password are required", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    throw new AuthServiceError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new AuthServiceError("Invalid email or password", 401);
  }

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    token: generateToken(user.id),
  };
};

const getProfile = async (userId) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AuthServiceError("User not found", 404);
  }

  return user;
};

module.exports = {
  AuthServiceError,
  register,
  login,
  getProfile,
};
