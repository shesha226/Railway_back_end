import { Router } from "express";
import * as userController from "../controller/userControllrer";

const router = Router();

// Base URL: /api/users
router.post("/", userController.createUser);         // POST /api/users
router.get("/", userController.getAllUsers);        // GET /api/users
router.get("/:id", userController.getUserById);     // GET /api/users/:id
router.put("/:id", userController.updateUser);      // PUT /api/users/:id
router.delete("/:id", userController.deleteUser);   // DELETE /api/users/:id

export default router;
