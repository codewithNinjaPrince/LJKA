import express from "express";
import {
  verifyWhatsAppWebhook,
  receiveWhatsAppWebhook,
  sendLocalPaymentPendingTemplateTest,
} from "../controller/whatsappController.js";

const whatsappRouter = express.Router();

whatsappRouter.get("/webhook", verifyWhatsAppWebhook);
whatsappRouter.post("/webhook", receiveWhatsAppWebhook);
whatsappRouter.post("/messages/test-kyc-payment-pending", sendLocalPaymentPendingTemplateTest);

export default whatsappRouter;
