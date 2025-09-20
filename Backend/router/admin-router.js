import express from "express"
import adminController from "../controllers/admin-controller.js";
import authMiddleware from "../middlewares/auth-middleware.js"
import adminMiddleware from "../middlewares/admin-middleware.js";
const router=express.Router();

//Users route

router.get("/users",authMiddleware,adminMiddleware,adminController.getAllUsers);

router.get("/users/:id", authMiddleware, adminMiddleware, adminController.getUserById); 

router.patch("/users/update/:id", authMiddleware, adminMiddleware, adminController.updateUserById); 

router.delete("/users/:id", authMiddleware, adminMiddleware, adminController.deleteUser); 
 

//contacts routes

router.get("/contacts",authMiddleware,adminMiddleware,adminController.getAllContacts)


router.delete("/contacts/:id", authMiddleware, adminMiddleware, adminController.deleteContact);




export default router;