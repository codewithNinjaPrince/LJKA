import express from "express";
import {
  verifyWhatsAppWebhook,
  receiveWhatsAppWebhook,
  sendLocalWelcomeTemplateTest,
} from "../controller/whatsappController.js";

const whatsappRouter = express.Router();

whatsappRouter.get("/webhook", verifyWhatsAppWebhook);
whatsappRouter.post("/webhook", receiveWhatsAppWebhook);
whatsappRouter.post("/messages/test-welcome", sendLocalWelcomeTemplateTest);

export default whatsappRouter;
