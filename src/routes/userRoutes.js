import express from 'express';
import userControllers from '../controllers/userControllers.js';

const router = express.Router();

router.get("/", userControllers.getUsers);
router.get("/:id", userControllers.getUserById);
router.post("/", userControllers.createUser);
router.delete("/:id", userControllers.deleteUser);
router.put("/:id", userControllers.updateUser);
router.patch("/:id/password", userControllers.updateUserPassword);



export default router;