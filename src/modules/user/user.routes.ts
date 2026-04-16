import { Router } from "express";
import * as controller from "./user.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/", authMiddleware, controller.getAllUsers);

export default router;