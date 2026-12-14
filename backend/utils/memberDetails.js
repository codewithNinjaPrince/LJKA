import validator from "validator";
import ReferralCode from "../models/referralCodeModel.js";
import { ageFromCalendarDate, parseCalendarDate } from "./calendarDate.js";
import { ensureLegacyReferralCodes } from "./legacyReferrals.js";
import { isValidAadhaar } from "./aadhaar.js";

const EMPLOYMENT = ["government", "private", "business", "others"];
const GENDERS = ["male", "female", "other"];

export const buildAddress = (address = {}) => ({
  stateCode: Number(address.stateCode),
  stateName: String(address.stateName || "").trim(),
  districtCode: Number(address.districtCode),
  districtName: String(address.districtName || "").trim(),
  tehsilCode: Number(address.tehsilCode),
  tehsilName: String(address.tehsilName || "").trim(),
  townVillage: String(address.townVillage || "").trim(),
  address: String(address.address || "").trim(),
  pincode: String(address.pincode || "").trim(),
});

export const validateMemberDetails = async (body, { requirePassword = false, requireAadhaar = false, requireReferral = false, existingDob = null } = {}) => {
  const fullName = String(body.fullName || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const mobile = String(body.mobile || "").trim();
  const fatherHusbandName = String(body.fatherHusbandName || "").trim();
  const aadhaar = String(body.aadhaar || "").trim();
  const gender = String(body.gender || "").trim();
  const employmentStatus = String(body.employmentStatus || "").trim();
  const occupation = String(body.occupation || "").trim();
  let referralCode = String(body.referralCode || "").trim().toUpperCase();
  const dob = parseCalendarDate(body.dob);
  const address = buildAddress(body.address || {});
  const nominee = {
    name: String(body.nominee?.name || "").trim(),
    mobile: String(body.nominee?.mobile || "").trim(),
    aadhaar: String(body.nominee?.aadhaar || "").trim(),
    relationship: String(body.nominee?.relationship || "").trim(),
  };

  if (!fullName) return { error: "Full name is required" };
  if (body.email !== undefined && !validator.isEmail(email)) return { error: "A valid email is required" };
  if (!/^[6-9]\d{9}$/.test(mobile)) return { error: "A valid 10-digit mobile number is required" };
  if (!fatherHusbandName) return { error: "Father/Husband name is required" };
  if (requireAadhaar && !/^\d{12}$/.test(aadhaar)) return { error: "Aadhaar number must be exactly 12 digits" };
  if (aadhaar && !/^\d{12}$/.test(aadhaar)) return { error: "Aadhaar number must be exactly 12 digits" };
  if (!dob) return { error: "A valid date of birth is required" };

  const age = ageFromCalendarDate(dob);
  if (age < 18) return { error: "Member must be at least 18 years old" };
  const savedDob = parseCalendarDate(existingDob);
  const keepsGrandfatheredDob = savedDob
    && ageFromCalendarDate(savedDob) > 55
    && savedDob.getTime() === dob.getTime();
  if (age > 55 && !keepsGrandfatheredDob) return { error: "Member age must be between 18 and 55 years" };
  if (!GENDERS.includes(gender)) return { error: "Gender is required" };

  if (!Number.isInteger(address.stateCode) || !address.stateName) return { error: "State is required" };
  if (!Number.isInteger(address.districtCode) || !address.districtName) return { error: "District is required" };
  if (!Number.isInteger(address.tehsilCode) || !address.tehsilName) return { error: "Tehsil is required" };
  if (!address.townVillage) return { error: "Town / village / city is required" };
  if (!address.address) return { error: "Address is required" };
  if (!/^\d{6}$/.test(address.pincode)) return { error: "Pincode must be exactly 6 digits" };

  if (!EMPLOYMENT.includes(employmentStatus)) return { error: "Employment status is required" };
  if (!occupation) return { error: "Occupation is required" };

  if (requireReferral) {
    if (!referralCode) referralCode = "AY92";
    await ensureLegacyReferralCodes();
    const referral = await ReferralCode.findOne({ code: referralCode, isActive: true }).select("_id");
    // Unknown referral codes, including an unregistered *1100 code, are
    // deliberately stored under the default AY92 code and receive no waiver.
    if (!referral) referralCode = "AY92";
  }

  if (!nominee.name) return { error: "Nominee name is required" };
  if (!/^[6-9]\d{9}$/.test(nominee.mobile)) return { error: "A valid nominee mobile number is required" };
  // Nominee Aadhaar is optional. When supplied, it must still be a valid
  // Aadhaar number so incomplete or invalid values are never stored.
  if (nominee.aadhaar && !isValidAadhaar(nominee.aadhaar)) return { error: "A valid nominee Aadhaar number is required when provided" };
  if (!nominee.relationship) return { error: "Nominee relationship is required" };

  if (requirePassword) {
    const password = String(body.password || "");
    if (password.length < 6 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      return { error: "Password must include a letter and number and be at least 6 characters" };
    }
  }

  return {
    data: {
      fullName,
      email,
      mobile,
      fatherHusbandName,
      aadhaar: aadhaar || undefined,
      dob,
      gender,
      address,
      employmentStatus,
      occupation,
      referralCode: referralCode || undefined,
      nominee: { ...nominee, aadhaar: nominee.aadhaar || undefined },
      password: body.password,
      accountStatus: ["active", "disabled", "deceased"].includes(body.accountStatus) ? body.accountStatus : "active",
    },
  };
};
