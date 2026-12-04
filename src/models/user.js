const userRepository = require("../repositories/userRepository");

const findUserById = (id) => userRepository.findById(id);
const findUserByEmail = (email) => userRepository.findByEmail(email);
const createUser = (user) => userRepository.create(user);

module.exports = {
  findUserById,
  findUserByEmail,
  createUser,
};
