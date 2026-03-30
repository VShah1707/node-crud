import { Router } from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controllers/user.controllers.js";
import { validateUser } from "../validator/index.js";
import { validate } from "../middleware/index.js";

const router = Router();

router.post("/create", validateUser(), validate, createUser);
router.get("/get-all-users", getAllUsers);
router.put("/:id", validateUser(), validate, updateUser);
router.delete("/:id", deleteUser);
router.get("/get-user-by-id/:id", getUserById);

export default router;
