import express from "express";
import { sendMessage, getMessages } from "../controllers/contactController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Route publique : envoyer un message
router.post("/new-contact", sendMessage);

// Route protégée : récupérer tous les messages
router.get("/contacts", authMiddleware, getMessages);

export default router;







