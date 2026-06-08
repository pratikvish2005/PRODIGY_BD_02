const User = require('../models/User');
const asyncHandler = require('../middleware/asyncHandler');

const createError = (statusCode, message, details) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  if (details) {
    error.details = details;
  }
  return error;
};

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findOne({ id: req.params.id });

  if (!user) {
    throw createError(404, 'User not found.');
  }

  res.status(200).json({ success: true, data: user });
});

const createUser = asyncHandler(async (req, res) => {
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    age: Number(req.body.age),
  });

  res.status(201).json({
    success: true,
    message: 'User created successfully.',
    data: user,
  });
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findOne({ id: req.params.id });

  if (!user) {
    throw createError(404, 'User not found.');
  }

  const updatedUser = await User.findOneAndUpdate(
    { id: req.params.id },
    {
      name: req.body.name ?? user.name,
      email: req.body.email ?? user.email,
      age: req.body.age !== undefined ? Number(req.body.age) : user.age,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    success: true,
    message: 'User updated successfully.',
    data: updatedUser,
  });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findOneAndDelete({ id: req.params.id });

  if (!user) {
    throw createError(404, 'User not found.');
  }

  res.status(200).json({
    success: true,
    message: 'User deleted successfully.',
    data: user,
  });
});

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
