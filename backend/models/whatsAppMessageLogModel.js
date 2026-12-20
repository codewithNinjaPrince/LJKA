import mongoose from "mongoose";

const whatsAppMessageLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
  memberName: { type: String, default: "" },
  memberId: { type: String, default: "", index: true },
  recipientMasked: { type: String, default: "" },
  templateName: { type: String, required: true, index: true },
  languageCode: { type: String, default: "hi" },
  parameters: { type: [String], default: [] },
  requestedAt: { type: Date, default: Date.now, index: true },
  sentAt: { type: Date, default: null },
  status: { type: String, enum: ["requested", "accepted", "failed", "rejected"], default: "requested", index: true },
  retryCount: { type: Number, default: 0 },
  rejectedAt: { type: Date, default: null },
  rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  metaMessageId: { type: String, default: "" },
  error: { type: String, default: "" },
}, { timestamps: true });

whatsAppMessageLogSchema.index({ createdAt: -1 });
export default mongoose.model("WhatsAppMessageLog", whatsAppMessageLogSchema);
