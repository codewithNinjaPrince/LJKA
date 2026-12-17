import User from "../models/userModel.js";
import { isValidAadhaar } from "../utils/aadhaar.js";
import generateMemberId from "../utils/generateMemberId.js";
import ReferralCode from "../models/referralCodeModel.js";
import { getMembershipExpiryAt } from "../utils/membershipExpiry.js";
import { ensureLegacyReferralCodes } from "../utils/legacyReferrals.js";
import { getReferralBenefit } from "../utils/referralBenefits.js";
import { sendWhatsAppTemplate } from "../config/whatsappService.js";

const sendWelcomeMessageOnce = async (user) => {
    // Claim the one permitted Meta send before calling the external API. This
    // prevents duplicate welcome messages even if KYC is double-submitted.
    const claimed = await User.findOneAndUpdate(
        { _id: user._id, whatsappWelcomeMessageStatus: { $in: ["not_sent", null] } },
        { $set: { whatsappWelcomeMessageStatus: "attempted", whatsappWelcomeMessageAttemptedAt: new Date() } },
        { new: true }
    );
    if (!claimed) return;

    try {
        const result = await sendWhatsAppTemplate({
            to: claimed.mobile,
            templateName: "ljka_welcome",
            languageCode: "hi",
            namedBodyParameters: [{ name: "member_name", value: claimed.fullName }],
        });
        await User.updateOne(
            { _id: claimed._id },
            {
                $set: {
                    whatsappWelcomeMessageStatus: "accepted",
                    whatsappWelcomeMessageSentAt: new Date(),
                    whatsappWelcomeMessageId: result?.messages?.[0]?.id || "",
                    whatsappWelcomeMessageError: "",
                },
            }
        );
    } catch (error) {
        // Do not print member contact information or Meta response details.
        console.error("WhatsApp welcome message request failed");
        await User.updateOne(
            { _id: claimed._id },
            { $set: { whatsappWelcomeMessageStatus: "failed", whatsappWelcomeMessageError: String(error.message || "Unable to send").slice(0, 500) } }
        );
    }
};

const submitKYC = async (req, res) => {
    try {
        // User ID should come from JWT middleware
        const userId = req.userId;

        const {
            referralCode,
            fatherHusbandName,
            aadhaar,
            dob,
            gender,

            address,

            employmentStatus,
            occupation,

            nominee,
            kycConsent,
            whatsappConsent,
        } = req.body;

        if (kycConsent !== true) {
            return res.status(400).json({
                success: false,
                message:
                    "You must accept the Terms & Conditions and Privacy Policy before submitting KYC",
            });
        }

        if (whatsappConsent !== true) {
            return res.status(400).json({
                success: false,
                message: "Please consent to receive the LJKA WhatsApp welcome message",
            });
        }

        // ==========================================
        // BASIC VALIDATION
        // ==========================================

        if (!fatherHusbandName?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Father/Husband name is required",
            });
        }

        // ==========================================
        // AADHAAR VALIDATION
        // ==========================================

        if (!aadhaar) {
            return res.status(400).json({
                success: false,
                message: "Aadhaar number is required",
            });
        }

        if (!isValidAadhaar(aadhaar)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid Aadhaar number",
            });
        }

        // ==========================================
        // DOB
        // ==========================================

        if (!dob) {
            return res.status(400).json({
                success: false,
                message: "Date of birth is required",
            });
        }

        const dobDate = new Date(dob);

        if (Number.isNaN(dobDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid date of birth",
            });
        }

        const today = new Date();

        let age = today.getFullYear() - dobDate.getFullYear();

        const monthDiff = today.getMonth() - dobDate.getMonth();

        if (
            monthDiff < 0 ||
            (monthDiff === 0 && today.getDate() < dobDate.getDate())
        ) {
            age--;
        }

        if (age < 18) {
            return res.status(400).json({
                success: false,
                message: "You must be at least 18 years old",
            });
        }

        if (age > 55) {
            return res.status(400).json({
                success: false,
                message: "Member age must be between 18 and 55 years",
            });
        }

        // ==========================================
        // GENDER
        // ==========================================

        if (!gender) {
            return res.status(400).json({
                success: false,
                message: "Gender is required",
            });
        }

        if (!["male", "female", "other"].includes(gender)) {
            return res.status(400).json({
                success: false,
                message: "Invalid gender",
            });
        }

        // ==========================================
        // ADDRESS
        // ==========================================

        if (!address) {
            return res.status(400).json({
                success: false,
                message: "Address details are required",
            });
        }

        const {
            stateCode,
            stateName,
            districtCode,
            districtName,
            tehsilCode,
            tehsilName,
            townVillage,
            address: addressLine,
            pincode,
        } = address;

        if (
            stateCode === undefined ||
            stateCode === null ||
            !stateName?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "State is required",
            });
        }

        if (
            districtCode === undefined ||
            districtCode === null ||
            !districtName?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "District is required",
            });
        }

        if (
            tehsilCode === undefined ||
            tehsilCode === null ||
            !tehsilName?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Tehsil is required",
            });
        }

        if (!Number.isInteger(Number(stateCode))) {
            return res.status(400).json({
                success: false,
                message: "Invalid state code",
            });
        }

        if (!Number.isInteger(Number(districtCode))) {
            return res.status(400).json({
                success: false,
                message: "Invalid district code",
            });
        }

        if (!Number.isInteger(Number(tehsilCode))) {
            return res.status(400).json({
                success: false,
                message: "Invalid tehsil code",
            });
        }

        if (!townVillage?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Town / Village / City is required",
            });
        }

        if (!addressLine?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Address is required",
            });
        }

        if (!/^\d{6}$/.test(pincode)) {
            return res.status(400).json({
                success: false,
                message: "Pincode must be exactly 6 digits",
            });
        }

        // ==========================================
        // EMPLOYMENT
        // ==========================================

        if (!employmentStatus) {
            return res.status(400).json({
                success: false,
                message: "Employment status is required",
            });
        }

        const allowedEmployment = [
            "government",
            "private",
            "business",
            "others",
        ];

        if (!allowedEmployment.includes(employmentStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employment status",
            });
        }

        if (!occupation?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Occupation is required",
            });
        }


        let finalReferralCode = String(referralCode || "")
            .trim()
            .toUpperCase();

        // Retain referral codes from the pre-admin referral system, then look
        // up the actual active code in MongoDB.
        await ensureLegacyReferralCodes();
        const referral = finalReferralCode
            ? await ReferralCode.findOne({
                code: finalReferralCode,
                isActive: true,
            }).select("_id code createdBy benefitEligible")
            : null;

        const validReferralCode = Boolean(referral);
        const referralBenefit = validReferralCode
            ? getReferralBenefit(referral)
            : getReferralBenefit(null);
        const qualifiesForMembership = referralBenefit.fullWaiver;

        if (!validReferralCode) {
            finalReferralCode = "AY92";

            const defaultReferral = await ReferralCode.findOne({
                code: finalReferralCode,
                isActive: true,
            }).select("_id code createdBy benefitEligible");

            if (!defaultReferral) {
                return res.status(500).json({
                    success: false,
                    message: "Default referral configuration is unavailable",
                });
            }
        }


        // ==========================================
        // NOMINEE
        // ==========================================

        if (!nominee) {
            return res.status(400).json({
                success: false,
                message: "Nominee details are required",
            });
        }

        if (!nominee.name?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Nominee name is required",
            });
        }

        if (!nominee.mobile || !/^[6-9]\d{9}$/.test(nominee.mobile)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid nominee mobile number",
            });
        }

        if (nominee.aadhaar?.trim() && !isValidAadhaar(nominee.aadhaar.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid nominee Aadhaar number when provided",
            });
        }

        if (!nominee.relationship?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Nominee relationship is required",
            });
        }

        // ==========================================
        // FIND USER
        // ==========================================

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // ==========================================
        // ALREADY COMPLETED
        // ==========================================

        if (user.kycCompleted) {
            return res.status(400).json({
                success: false,
                message: "KYC has already been completed",
            });
        }

        // ==========================================
        // DUPLICATE AADHAAR
        // ==========================================

        const existingAadhaar = await User.findOne({
            aadhaar,
            _id: { $ne: userId },
        });

        if (existingAadhaar) {
            return res.status(409).json({
                success: false,
                message: "This Aadhaar number is already registered",
            });
        }

        // ==========================================
        // UPDATE USER
        // ==========================================
        user.referralCode = finalReferralCode;
        user.firstVyawasthaDiscountAmount = referralBenefit.discountAmount;
        user.firstVyawasthaDiscountReferralCode = referralBenefit.discountAmount
            ? referralBenefit.code
            : "";
        user.firstVyawasthaDiscountConsumedAt = qualifiesForMembership
            ? new Date()
            : null;

        user.fatherHusbandName = fatherHusbandName.trim().toUpperCase();
        user.aadhaar = aadhaar.trim();
        user.dob = dobDate;
        user.gender = gender;

        user.address = {
            stateCode: Number(stateCode),
            stateName: stateName.trim().toUpperCase(),

            districtCode: Number(districtCode),
            districtName: districtName.trim().toUpperCase(),

            tehsilCode: Number(tehsilCode),
            tehsilName: tehsilName.trim().toUpperCase(),

            townVillage: townVillage.trim().toUpperCase(),

            address: addressLine.trim().toUpperCase(),
            pincode: pincode.trim(),
        };

        user.employmentStatus = employmentStatus;
        user.occupation = occupation.trim().toUpperCase();

        user.nominee = {
            name: nominee.name.trim().toUpperCase(),
            mobile: nominee.mobile,
            aadhaar: nominee.aadhaar?.trim() || undefined,
            relationship: nominee.relationship.trim(),
        };

        // ==========================================
        // MARK KYC COMPLETE
        // ==========================================


        user.kycCompleted = true;
        user.kycCompletedAt = new Date();

        if (qualifiesForMembership) {
            // A valid, active code ending in 1100 activates membership on
            // the KYC completion date and waives the first Vyawastha Shulk.
            user.membershipStatus = "active";
            user.membershipPaymentStatus = "paid";
            user.firstVyawasthaShulkWaived = true;
            user.firstVyawasthaDiscountAmount = 0;
            user.firstVyawasthaDiscountReferralCode = "";
            user.membershipStartDate = user.kycCompletedAt;
            user.membershipExpiresAt = getMembershipExpiryAt(user.kycCompletedAt);
            user.membershipRenewalReminderSentAt = null;
        } else {
            // KYC can complete, but membership remains pending.
            user.membershipStatus = "pending";
            user.membershipPaymentStatus = "pending";
            user.firstVyawasthaShulkWaived = false;
            user.membershipStartDate = null;
            user.membershipExpiresAt = null;
            user.membershipRenewalReminderSentAt = null;
        }

        user.kycConsentAcceptedAt = new Date();
        user.kycConsentTermsVersion = "1.0";
        user.kycConsentPrivacyVersion = "1.0";
        user.whatsappConsentAcceptedAt = new Date();
        user.whatsappConsentVersion = "1.0";

        if (!user.memberId) {
            user.memberId = await generateMemberId({
                address: user.address,
                employmentStatus: user.employmentStatus,
            });
        }

        await user.save();

        // The notification does not affect KYC completion. It is attempted
        // only once, after the completed member record is safely stored.
        await sendWelcomeMessageOnce(user);

        return res.status(200).json({
            success: true,
            message: qualifiesForMembership
                ? "KYC completed successfully. Membership activated."
                : "KYC completed successfully. Membership is pending activation.",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                memberId: user.memberId,
                referralCode: user.referralCode,
                kycCompleted: user.kycCompleted,
                membershipStatus: user.membershipStatus,
                membershipPaymentStatus: user.membershipPaymentStatus,
                firstVyawasthaShulkWaived: user.firstVyawasthaShulkWaived,
                firstVyawasthaDiscountAmount: user.firstVyawasthaDiscountAmount,
                membershipStartDate: user.membershipStartDate,
                membershipExpiresAt: user.membershipExpiresAt,
            },
        });

    } catch (error) {
        console.error("KYC ERROR:", error);

        // Mongo duplicate key
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Aadhaar number is already registered",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export { submitKYC };
