const userRepository = require("../repositories/userRepository");

const createUser = (user) => userRepository.create(user);
const findUserById = (id) => userRepository.findById(id);
const findUserByEmail = (email) => userRepository.findByEmail(email);

module.exports = {
  createUser,
  findUserById,
  findUserByEmail,
};
