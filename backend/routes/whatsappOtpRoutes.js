import express from "express";
import { testWhatsApp } from "../controller/whatsappOtpController.js";

const whatsappOtpRouter = express.Router();

whatsappOtpRouter.post("/send", testWhatsApp);

export default whatsappOtpRouter;