import { Router } from "express";
import{authToken} from "../middlewares/validateToken.js";
import {login,logout,register} from "../controllers/auth.controller.js"
import { validateSchema } from "../middlewares/validator.middleware.js";
import {loginSchema,registerSchema} from "../schemas/auth.schema.js";
const router =Router();

router.get("/login", validateSchema(loginSchema),login);
router.get("/logout", authToken,logout);
router.post("/register",validateSchema(registerSchema), register);
export default router;