import express from "express";
import controller from "../controllers/auth-controller.js";
import signupSchema from "../validator/auth-validator.js"; 
import validate from "../middlewares/error-middleware.js";
import authMiddleware from "../middlewares/auth-middleware.js"

const router = express.Router();

// Home route
router.get("/", controller.home);

//  Register route with Zod validation
router.post("/register", validate(signupSchema), controller.register);

// Login route
router.post("/login", controller.login);
router.get("/user", authMiddleware,controller.user);


export default router;
