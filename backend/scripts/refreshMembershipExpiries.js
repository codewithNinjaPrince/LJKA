import "dotenv/config";
import mongoose from "mongoose";
import dns from "node:dns";
import User from "../models/userModel.js";
import VyawasthaPayment from "../models/vyawasthaPaymentModel.js";
import { getMembershipExpiryAt } from "../utils/membershipExpiry.js";

const BATCH_SIZE = 500;
const applyChanges = process.argv.includes("--apply");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const isValidDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const writeUpdates = async (model, operations) => {
  let modifiedCount = 0;
  for (let index = 0; index < operations.length; index += BATCH_SIZE) {
    const result = await model.bulkWrite(
      operations.slice(index, index + BATCH_SIZE),
      { ordered: false }
    );
    modifiedCount += result.modifiedCount;
  }
  return modifiedCount;
};

const run = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  try {
    const users = await User.find({
      $or: [
        { membershipPaymentStatus: "paid" },
        { membershipStatus: "active" },
      ],
    })
      .select("_id membershipStartDate kycCompletedAt createdAt membershipExpiresAt")
      .lean();

    const userUpdates = [];
    for (const user of users) {
      const startDate = isValidDate(
        user.membershipStartDate || user.kycCompletedAt || user.createdAt
      );
      if (!startDate) continue;

      const membershipExpiresAt = getMembershipExpiryAt(startDate);
      if (
        user.membershipExpiresAt &&
        new Date(user.membershipExpiresAt).getTime() === membershipExpiresAt.getTime()
      ) {
        continue;
      }

      userUpdates.push({
        updateOne: {
          filter: { _id: user._id },
          update: { $set: { membershipExpiresAt } },
        },
      });
    }

    const payments = await VyawasthaPayment.find({ paymentStatus: "verified" })
      .select("_id createdAt membershipExpiresAt")
      .lean();

    const paymentUpdates = [];
    for (const payment of payments) {
      const paymentDate = isValidDate(payment.createdAt);
      if (!paymentDate) continue;

      const membershipExpiresAt = getMembershipExpiryAt(paymentDate);
      if (
        payment.membershipExpiresAt &&
        new Date(payment.membershipExpiresAt).getTime() === membershipExpiresAt.getTime()
      ) {
        continue;
      }

      paymentUpdates.push({
        updateOne: {
          filter: { _id: payment._id },
          update: { $set: { membershipExpiresAt } },
        },
      });
    }

    console.log(`Paid/active user expiries to update: ${userUpdates.length}`);
    console.log(`Verified payment expiries to update: ${paymentUpdates.length}`);

    if (!applyChanges) {
      console.log("Preview only. Re-run with --apply to write these expiry dates.");
      return;
    }

    const [updatedUsers, updatedPayments] = await Promise.all([
      writeUpdates(User, userUpdates),
      writeUpdates(VyawasthaPayment, paymentUpdates),
    ]);

    console.log(`Paid/active user expiries updated: ${updatedUsers}`);
    console.log(`Verified payment expiries updated: ${updatedPayments}`);
  } finally {
    await mongoose.disconnect();
  }
};

run().catch((error) => {
  console.error("Membership expiry refresh failed:", error.message);
  process.exitCode = 1;
});
