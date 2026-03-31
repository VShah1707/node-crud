import mongoose from "mongoose";
import { User } from "../models/users.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/async-handler.js";

const createUser = asyncHandler(async (req, res) => {
  const { name, age, email, contact } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.json(new ApiError(422, "User already exists"));
  }
  const user = await User.create({
    name,
    age,
    email,
    contact,
  });

  res.json(new ApiResponse(200, { data: user }, "User Created Successfully"));
});

const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const { all } = req.query;

  const count = await User.countDocuments(); // ✅ defined at top, used everywhere

  if (all === "true") {
    const users = await User.find();
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { users, totalUsers: count },
          "Users fetched successfully",
        ),
      );
  }

  const skip = (page - 1) * limit;
  const users = await User.find().skip(skip).limit(limit);
  const pagination = {
    totalUsers: count,
    currentPage: page,
    totalPages: Math.ceil(count / limit),
    limit,
    hasNextPage: page < Math.ceil(count / limit),
    hasPrevPage: page > 1,
  };

  return res
    .status(200)
    .json(
      new ApiResponse(200, { users, pagination }, "Users fetched successfully"),
    );
});

const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json(new ApiError(400, "Invalid URL"));
  }
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    return res.status(404).json(new ApiError(404, "User not found"));
  }
  res.status(200).json(new ApiResponse(200, user, "User deleted successfully"));
});

const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, email, age, contact } = req.body;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json(new ApiError(400, "Invalid URL"));
  }
  const user = await User.findByIdAndUpdate(
    id,
    {
      name: name,
      email: email,
      age: age,
      contact: contact,
    },
    { new: true },
  );
  if (!user) {
    return res.status(404).json(new ApiError(404, "User not found"));
  }
  res.status(200).json(new ApiResponse(200, user, "User updated successfully"));
});

const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json(new ApiError(400, "Invalid URL"));
  }

  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json(new ApiError(404, "User not found"));
  }

  res.status(200).json(new ApiResponse(200, user, "User fetched successfully"));
});
export { createUser, getAllUsers, deleteUser, updateUser, getUserById };
