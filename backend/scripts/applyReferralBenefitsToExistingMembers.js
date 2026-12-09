import "dotenv/config";
import connectDB from "../config/mongodb.js";
import User from "../models/userModel.js";
import ReferralCode from "../models/referralCodeModel.js";
import { ensureLegacyReferralCodes } from "../utils/legacyReferrals.js";
import { getReferralBenefit } from "../utils/referralBenefits.js";
import { getMembershipExpiryAt } from "../utils/membershipExpiry.js";

const run = async () => {
  await connectDB();
  await ensureLegacyReferralCodes();

  const referrals = await ReferralCode.find({ isActive: true })
    .select("code createdBy benefitEligible")
    .lean();
  const benefitsByCode = new Map(
    referrals.map((referral) => [
      referral.code,
      getReferralBenefit(referral),
    ]),
  );

  const members = await User.find({
    kycCompleted: true,
    referralCode: { $exists: true, $ne: "" },
  }).select("referralCode kycCompletedAt createdAt firstVyawasthaShulkWaived firstVyawasthaDiscountAmount firstVyawasthaDiscountReferralCode firstVyawasthaDiscountConsumedAt membershipStatus membershipPaymentStatus membershipStartDate membershipExpiresAt membershipRenewalReminderSentAt");

  let updated = 0;
  for (const member of members) {
    const benefit = benefitsByCode.get(String(member.referralCode).trim().toUpperCase());
    if (!benefit) continue;

    let changed = false;
    if (benefit.fullWaiver && !member.firstVyawasthaShulkWaived) {
      const activatedAt = member.kycCompletedAt || member.createdAt || new Date();
      member.membershipStatus = "active";
      member.membershipPaymentStatus = "paid";
      member.firstVyawasthaShulkWaived = true;
      member.firstVyawasthaDiscountAmount = 0;
      member.firstVyawasthaDiscountReferralCode = "";
      member.firstVyawasthaDiscountConsumedAt = member.firstVyawasthaDiscountConsumedAt || activatedAt;
      member.membershipStartDate = member.membershipStartDate || activatedAt;
      member.membershipExpiresAt = getMembershipExpiryAt(member.membershipStartDate);
      member.membershipRenewalReminderSentAt = null;
      changed = true;
    } else if (
      !benefit.fullWaiver &&
      benefit.discountAmount > 0 &&
      !member.firstVyawasthaDiscountConsumedAt &&
      member.firstVyawasthaDiscountAmount !== benefit.discountAmount
    ) {
      member.firstVyawasthaDiscountAmount = benefit.discountAmount;
      member.firstVyawasthaDiscountReferralCode = benefit.code;
      changed = true;
    }

    if (changed) {
      await member.save();
      updated += 1;
    }
  }

  console.log(`Referral benefits applied to ${updated} existing member(s).`);
};

run()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("REFERRAL BENEFIT REPAIR ERROR:", error);
    process.exit(1);
  });
