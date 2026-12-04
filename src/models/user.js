const userRepository = require("../repositories/userRepository");

const createUser = (user) => userRepository.create(user);
const findUserByEmail = (email) => userRepository.findByEmail(email);
const findUserById = (id) => userRepository.findById(id);

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};
