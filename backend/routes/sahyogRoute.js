import express from "express";
import { adminAuth, requirePermission } from "../middleware/adminAuth.js";
import * as sahyog from "../controller/sahyogController.js";
import { createCloudinarySignedUpload } from "../middleware/cloudinaryUpload.js";

const router = express.Router();
const requireSahyogWrite = (req, res, next) => {
  if (req.admin?.role === "superadmin") return next();
  const actions = req.admin?.permissions?.find((entry) => entry.module === "sahyog")?.actions || [];
  if (actions.includes("create") || actions.includes("update")) return next();
  return res.status(403).json({ success: false, message: "Permission denied: sahyog upload" });
};
router.get("/sahyog", requirePermission("sahyog", "view"), sahyog.listSahyog);
router.get("/sahyog/eligible-members", requirePermission("sahyog", "create"), sahyog.listEligibleSahyogMembers);
router.post("/sahyog/qr/sign", requireSahyogWrite, createCloudinarySignedUpload(sahyog.getSahyogQrUploadOptions), sahyog.createSahyogQrSignature);
router.post("/sahyog", requirePermission("sahyog", "create"), sahyog.createSahyog);
router.get("/sahyog/:id", requirePermission("sahyog", "view"), sahyog.getSahyog);
router.patch("/sahyog/:id", requirePermission("sahyog", "update"), sahyog.updateSahyog);
router.delete("/sahyog/:id", requirePermission("sahyog", "delete"), sahyog.disableSahyog);
router.get("/sahyog/:id/donations", requirePermission("sahyog-donations", "view"), sahyog.listDonations);
router.patch("/sahyog/:id/donations/:donationId/verify", requirePermission("sahyog-donations", "verify"), sahyog.verifyDonation);
router.patch("/sahyog/:id/donations/:donationId/reject", requirePermission("sahyog-donations", "reject"), sahyog.rejectDonation);
export default router;
