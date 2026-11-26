// Referral benefits are resolved once, at KYC completion, and saved on the
// member. Never recalculate them from a later edit to a referral code.
export const getReferralBenefit = (referral) => {
  const code = String(referral?.code || "").trim().toUpperCase();

  // The established *1100 programme remains unchanged for every active code.
  if (code.endsWith("1100")) {
    return { code, fullWaiver: true, discountAmount: 0 };
  }

  // The new two-digit benefit is available only to a code managed by a
  // superadmin. Imported/legacy codes remain valid referrals but cannot gain
  // a new monetary benefit merely because they happen to end in digits.
  const managed = Boolean(referral?.benefitEligible || referral?.createdBy);
  const match = code.match(/(\d{2})$/);
  const discountAmount = managed && match ? Number(match[1]) : 0;

  return { code, fullWaiver: false, discountAmount };
};
