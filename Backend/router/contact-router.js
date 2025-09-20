import express from "express";
const router = express.Router();
import ContactForm  from "../controllers/contact-controller.js";


// POST route for contact form
router.post("/contact", ContactForm);

export default router;
