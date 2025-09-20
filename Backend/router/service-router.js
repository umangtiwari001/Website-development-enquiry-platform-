import express from "express"
import services from "../controllers/service-controller.js";

const router=express.Router();

router.get("/services",services);

export default router;


