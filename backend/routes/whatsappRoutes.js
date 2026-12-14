import express from "express";
import {
  verifyWhatsAppWebhook,
  receiveWhatsAppWebhook,
} from "../controller/whatsappController.js";

const whatsappRouter = express.Router();

whatsappRouter.get("/webhook", verifyWhatsAppWebhook);
whatsappRouter.post("/webhook", receiveWhatsAppWebhook);

export default whatsappRouter;