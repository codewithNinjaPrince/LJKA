import React, {
  useContext,
  useEffect,
  useState,
} from "react";

import { Link, useParams } from "react-router-dom";

import {
  FaHeart,
  FaShieldAlt,
} from "react-icons/fa";

import { LJKAContext } from "../context/LJKAContext";
import { useLanguage } from "../context/LanguageContext";
import { upper } from "../utils/displayText";

// ======================================================
// SAHYOG TRANSLATIONS
// ======================================================

const sahyogContent = {
  en: {
    loading: "Loading Sahyog case…",

    unavailable: "This Sahyog case is unavailable.",

    requestFailed: "Your request could not be recorded.",

    donationFailed:
      "Unable to record your donation request right now.",

    back: "All Sahyog cases",

    caseTitle: "Sahyog case",

    memberId: "Member ID",

    passedAway: "Passed away",

    deathReason: "Death reason",

    familyInformation: "Family information",

    paymentDetails: "Public payment details",

    upiId: "UPI ID",

    bank: "Bank",

    accountHolder: "Account holder",

    accountNumber: "Account number",

    ifsc: "IFSC code",

    branch: "Branch",

    scanToPay: "Scan to pay",

    qrAlt: "Sahyog payment QR code",

    privacy:
      "Contact, KYC and donor details are never displayed publicly.",

    verifiedDonations: "Verified donations received",

    donation: "verified donation",

    donations: "verified donations",

    target: "Target",

    remaining: "remaining",

    offerSahyog: "Offer Sahyog",

    paymentNotice:
      "Payment processing is not yet connected. A submission is recorded as pending and never treated as payment success.",

    amount: "Amount (₹)",

    recordIntent: "Record donation intent",
  },

  hi: {
    loading: "सहयोग विवरण लोड हो रहा है…",

    unavailable: "यह सहयोग विवरण उपलब्ध नहीं है।",

    requestFailed:
      "आपका अनुरोध दर्ज नहीं किया जा सका।",

    donationFailed:
      "अभी आपका सहयोग अनुरोध दर्ज नहीं किया जा सका।",

    back: "सभी सहयोग विवरण",

    caseTitle: "सहयोग विवरण",

    memberId: "सदस्य आईडी",

    passedAway: "निधन की तिथि",

    deathReason: "निधन का कारण",

    familyInformation: "परिवार की जानकारी",

    paymentDetails: "सार्वजनिक भुगतान विवरण",

    upiId: "यूपीआई आईडी",

    bank: "बैंक",

    accountHolder: "खाताधारक का नाम",

    accountNumber: "खाता संख्या",

    ifsc: "आईएफएससी कोड",

    branch: "शाखा",

    scanToPay: "भुगतान के लिए स्कैन करें",

    qrAlt: "सहयोग भुगतान क्यूआर कोड",

    privacy:
      "संपर्क, केवाईसी और सहयोगकर्ताओं की व्यक्तिगत जानकारी सार्वजनिक नहीं की जाती है।",

    verifiedDonations:
      "प्राप्त सत्यापित सहयोग राशि",

    donation: "सत्यापित सहयोग",

    donations: "सत्यापित सहयोग",

    target: "लक्ष्य",

    remaining: "शेष",

    offerSahyog: "सहयोग करें",

    paymentNotice:
      "भुगतान सुविधा अभी उपलब्ध नहीं है। आपका सहयोग अनुरोध लंबित के रूप में दर्ज किया जाएगा। इसे सफल भुगतान नहीं माना जाएगा।",

    amount: "सहयोग राशि (₹)",

    recordIntent: "सहयोग अनुरोध दर्ज करें",
  },
};

// ======================================================
// SAHYOG DETAILS SAHYOG
// ======================================================

const SahyogDetails = () => {
  const { backendUrl } = useContext(LJKAContext);

  const { language } = useLanguage();

  const { id } = useParams();

  const content = sahyogContent[language] || sahyogContent.hi;

  const [item, setItem] = useState(null);

  const [amount, setAmount] = useState("");

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState("");

  // ====================================================
  // FETCH SAHYOG DETAILS
  // ====================================================

  useEffect(() => {
    setItem(null);
    setMessage("");

    fetch(
      `${backendUrl}/api/public/sahyog/${id}?_=${Date.now()}`,
      {
        cache: "no-store",
      }
    )
      .then((response) => {
        if (!response.ok) {
          return Promise.reject();
        }

        return response.json();
      })
      .then((data) => {
        setItem(data.sahyog);
      })
      .catch(() => {
        setMessage("unavailable");
      });
  }, [backendUrl, id]);

  // ====================================================
  // RECORD DONATION INTENT
  // ====================================================

  const donate = async (event) => {
    event.preventDefault();

    setMessage("");
    setMessageType("");

    try {
      const response = await fetch(
        `${backendUrl}/api/public/sahyog/${id}/donations`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            amount: Number(amount),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage("requestFailed");
        setMessageType("error");
        return;
      }

      setMessage(data.message || "requestFailed");
      setMessageType("response");
    } catch {
      setMessage("donationFailed");
      setMessageType("error");
    }
  };

  // ====================================================
  // LOADING / UNAVAILABLE STATE
  // ====================================================

  if (!item) {
    return (
      <main
        className="
          min-h-screen
          bg-[var(--ljka-bg)]
          px-5 py-16
          text-center
          text-[var(--ljka-muted)]
        "
      >
        {message === "unavailable"
          ? content.unavailable
          : content.loading}
      </main>
    );
  }

  // ====================================================
  // DONATION CALCULATIONS
  // ====================================================

  const target = item.targetAmount || 0;

  const received = item.donationSummary?.amount || 0;

  const donationCount = item.donationSummary?.count || 0;

  const remaining = Math.max(0, target - received);

  const progress = target
    ? Math.min(
        100,
        Math.round((received / target) * 100)
      )
    : 0;

  const bank = item.paymentDetails || {};

  // ====================================================
  // DATE FORMAT
  // ====================================================

  const formattedDate = item.dateOfDeath
    ? new Date(item.dateOfDeath).toLocaleDateString(
        language === "hi" ? "hi-IN" : "en-IN",
        {
          timeZone: "UTC",
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : "—";

  // ====================================================
  // MESSAGE TRANSLATION
  // ====================================================

  const displayMessage =
    messageType === "error"
      ? content[message]
      : message === "requestFailed"
        ? content.requestFailed
        : message;

  // ====================================================
  // SAHYOG UI
  // ====================================================

  return (
    <main className="min-h-screen bg-[var(--ljka-bg)]">

      <section
        className="
          mx-auto grid max-w-[1000px]
          gap-7 px-5 py-12
          sm:px-8
          md:grid-cols-[1.4fr_.8fr]
        "
      >

        {/* ==========================================
            LEFT SECTION — SAHYOG DETAILS
        ========================================== */}

        <article
          className="
            rounded-3xl
            border border-[var(--ljka-border-light)]
            bg-white p-6
            shadow-[var(--ljka-shadow-sm)]
            sm:p-8
          "
        >

          {/* Back Button */}

          <Link
            to="/sahyog-list"
            className="
              text-sm font-semibold
              text-[var(--ljka-primary)]
            "
          >
            ← {content.back}
          </Link>

          {/* Member Information */}

          <div className="mt-6 flex items-start gap-4">

            <div
              className="
                grid h-16 w-16 shrink-0
                place-items-center rounded-2xl
                bg-[var(--ljka-primary-bg)]
                text-2xl text-[var(--ljka-primary)]
              "
            >
              <FaHeart />
            </div>

            <div>

              <p
                className="
                  text-xs font-bold uppercase
                  tracking-[.16em]
                  text-[var(--ljka-gold-dark)]
                "
              >
                {content.caseTitle}
              </p>

              <h1
                className="
                  mt-1 text-3xl font-bold
                  text-[var(--ljka-primary)]
                "
              >
                {upper(item.member.fullName)}
              </h1>

              <p
                className="
                  mt-1 text-sm
                  text-[var(--ljka-muted)]
                "
              >
                {content.memberId}:{" "}
                {item.member.memberId}

                {" · "}

                {content.passedAway}:{" "}
                {formattedDate}
              </p>

              <p
                className="
                  mt-1 text-sm
                  text-[var(--ljka-muted)]
                "
              >
                {upper(item.member.district)}
                {" · "}
                {upper(item.member.tehsil)}
              </p>

            </div>

          </div>

          {/* ======================================
              DEATH REASON
          ====================================== */}

          <section
            className="
              mt-7 rounded-2xl
              border border-rose-100
              bg-rose-50 p-5
            "
          >

            <h2
              className="
                font-bold
                text-[var(--ljka-primary)]
              "
            >
              {content.deathReason}
            </h2>

            <p
              className="
                mt-2 whitespace-pre-wrap
                leading-7
                text-[var(--ljka-text)]
              "
            >
              {upper(item.causeOfDeath)}
            </p>

          </section>

          {/* ======================================
              SAHYOG DESCRIPTION
          ====================================== */}

          <p
            className="
              mt-7 whitespace-pre-wrap
              leading-7 text-[var(--ljka-text)]
            "
          >
            {upper(item.description, "")}
          </p>

          {/* ======================================
              FAMILY INFORMATION
          ====================================== */}

          {item.familyInfo && (
            <>
              <h2
                className="
                  mt-7 text-lg font-bold
                  text-[var(--ljka-primary)]
                "
              >
                {content.familyInformation}
              </h2>

              <p
                className="
                  mt-2 whitespace-pre-wrap
                  leading-7 text-[var(--ljka-text)]
                "
              >
                {upper(item.familyInfo)}
              </p>
            </>
          )}

          {/* ======================================
              PUBLIC PAYMENT DETAILS
          ====================================== */}

          <section
            className="
              mt-8 rounded-2xl
              bg-[var(--ljka-primary-bg)]
              p-5
            "
          >

            <h2
              className="
                font-bold
                text-[var(--ljka-primary)]
              "
            >
              {content.paymentDetails}
            </h2>

            <dl
              className="
                mt-4 grid gap-3 text-sm
                sm:grid-cols-2
              "
            >

              {/* UPI ID */}

              <div>
                <dt className="text-[var(--ljka-muted)]">
                  {content.upiId}
                </dt>

                <dd className="font-semibold">
                  {upper(item.publicPayment?.upiId)}
                </dd>
              </div>

              {/* Bank Name */}

              <div>
                <dt className="text-[var(--ljka-muted)]">
                  {content.bank}
                </dt>

                <dd className="font-semibold">
                  {upper(bank.bankName)}
                </dd>
              </div>

              {/* Account Holder */}

              <div>
                <dt className="text-[var(--ljka-muted)]">
                  {content.accountHolder}
                </dt>

                <dd className="font-semibold">
                  {upper(bank.accountHolderName)}
                </dd>
              </div>

              {/* Account Number */}

              <div>
                <dt className="text-[var(--ljka-muted)]">
                  {content.accountNumber}
                </dt>

                <dd className="font-semibold">
                  {upper(bank.accountNumber)}
                </dd>
              </div>

              {/* IFSC Code */}

              <div>
                <dt className="text-[var(--ljka-muted)]">
                  {content.ifsc}
                </dt>

                <dd className="font-semibold">
                  {upper(bank.ifsc)}
                </dd>
              </div>

              {/* Branch */}

              <div>
                <dt className="text-[var(--ljka-muted)]">
                  {content.branch}
                </dt>

                <dd className="font-semibold">
                  {upper(bank.branchName)}
                </dd>
              </div>

            </dl>

            {/* Payment QR Code */}

            {item.qrCode?.secureUrl && (
              <div
                className="
                  mt-5 border-t
                  border-[var(--ljka-border)]
                  pt-4
                "
              >

                <p
                  className="
                    text-sm font-bold
                    text-[var(--ljka-primary)]
                  "
                >
                  {content.scanToPay}
                </p>

                <img
                  src={item.qrCode.secureUrl}
                  alt={content.qrAlt}
                  className="
                    mt-3 h-52 w-52
                    rounded-xl border
                    bg-white object-contain p-3
                  "
                />

              </div>
            )}

          </section>

          {/* Privacy Notice */}

          <p
            className="
              mt-8 flex items-center gap-2
              text-xs leading-5
              text-[var(--ljka-muted)]
            "
          >

            <FaShieldAlt
              className="
                shrink-0
                text-[var(--ljka-primary)]
              "
            />

            {content.privacy}

          </p>

        </article>

        {/* ==========================================
            RIGHT SECTION — DONATION SUMMARY
        ========================================== */}

        <aside
          className="
            h-fit rounded-3xl
            border border-[var(--ljka-border-light)]
            bg-white p-6
            shadow-[var(--ljka-shadow-sm)]
          "
        >

          {/* Verified Donation Amount */}

          <p
            className="
              text-sm text-[var(--ljka-muted)]
            "
          >
            {content.verifiedDonations}
          </p>

          <p
            className="
              mt-1 text-3xl font-bold
              text-[var(--ljka-primary)]
            "
          >
            ₹{received.toLocaleString("en-IN")}
          </p>

          <p
            className="
              mt-1 text-sm
              text-[var(--ljka-muted)]
            "
          >
            {donationCount}{" "}
            {donationCount === 1
              ? content.donation
              : content.donations}
          </p>

          {/* ======================================
              TARGET & PROGRESS BAR
          ====================================== */}

          {target > 0 && (
            <>

              <div
                className="
                  mt-5 h-2 overflow-hidden
                  rounded-full
                  bg-[var(--ljka-primary-bg)]
                "
              >

                <div
                  className="
                    h-full bg-[var(--ljka-gold)]
                  "
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              <p
                className="
                  mt-2 text-sm
                  text-[var(--ljka-muted)]
                "
              >
                {content.target}{" "}
                ₹{target.toLocaleString("en-IN")}

                {" · "}

                ₹{remaining.toLocaleString("en-IN")}{" "}
                {content.remaining}
              </p>

            </>
          )}

          {/* ======================================
              DONATION FORM
          ====================================== */}

          <form
            onSubmit={donate}
            className="
              mt-7 border-t
              border-[var(--ljka-border-light)]
              pt-6
            "
          >

            <h2
              className="
                font-bold
                text-[var(--ljka-primary)]
              "
            >
              {content.offerSahyog}
            </h2>

            <p
              className="
                mt-2 text-sm leading-6
                text-[var(--ljka-muted)]
              "
            >
              {content.paymentNotice}
            </p>

            {/* Donation Amount */}

            <label
              className="
                mt-4 block text-sm font-medium
                text-[var(--ljka-text)]
              "
            >

              {content.amount}

              <input
                required
                min="1"
                type="number"
                value={amount}
                onChange={(event) =>
                  setAmount(event.target.value)
                }
                className="
                  mt-1 w-full rounded-lg
                  border border-[var(--ljka-border-light)]
                  p-3
                "
              />

            </label>

            {/* Submit Button */}

            <button
              type="submit"
              className="
                mt-3 w-full rounded-lg
                bg-[var(--ljka-primary)]
                px-4 py-3 text-sm font-bold
                text-white
              "
            >
              {content.recordIntent}
            </button>

            {/* Response Message */}

            {message && (
              <p
                className="
                  mt-3 text-sm
                  text-[var(--ljka-muted)]
                "
              >
                {displayMessage}
              </p>
            )}

          </form>

        </aside>

      </section>

    </main>
  );
};

export default SahyogDetails;


// import React, { useContext, useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { FaHeart, FaShieldAlt } from "react-icons/fa";
// import { LJKAContext } from "../context/LJKAContext";
// import { upper } from "../utils/displayText";

// const SahyogDetails = () => {
//   const { backendUrl } = useContext(LJKAContext); const { id } = useParams(); const [item, setItem] = useState(null); const [amount, setAmount] = useState(""); const [message, setMessage] = useState("");
//   useEffect(() => { fetch(`${backendUrl}/api/public/sahyog/${id}?_=${Date.now()}`, { cache: "no-store" }).then((r) => r.ok ? r.json() : Promise.reject()).then((data) => setItem(data.sahyog)).catch(() => setMessage("This Sahyog case is unavailable.")); }, [backendUrl, id]);
//   const donate = async (event) => { event.preventDefault(); setMessage(""); try { const response = await fetch(`${backendUrl}/api/public/sahyog/${id}/donations`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: Number(amount) }) }); const data = await response.json(); setMessage(data.message || "Your request could not be recorded."); } catch { setMessage("Unable to record your donation request right now."); } };
//   if (!item) return <main className="min-h-screen bg-[var(--ljka-bg)] px-5 py-16 text-center text-[var(--ljka-muted)]">{message || "Loading Sahyog case…"}</main>;
//   const target = item.targetAmount; const received = item.donationSummary.amount; const progress = target ? Math.min(100, Math.round((received / target) * 100)) : 0;
//   const bank = item.paymentDetails || {};
//   return <main className="min-h-screen bg-[var(--ljka-bg)]"><section className="mx-auto grid max-w-[1000px] gap-7 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_.8fr]"><article className="rounded-3xl border border-[var(--ljka-border-light)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8"><Link to="/sahyog-list" className="text-sm font-semibold text-[var(--ljka-primary)]">← All Sahyog cases</Link><div className="mt-6 flex items-start gap-4"><div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[var(--ljka-primary-bg)] text-2xl text-[var(--ljka-primary)]"><FaHeart /></div><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--ljka-gold-dark)]">Sahyog case</p><h1 className="mt-1 text-3xl font-bold text-[var(--ljka-primary)]">{upper(item.member.fullName)}</h1><p className="mt-1 text-sm text-[var(--ljka-muted)]">Member ID: {item.member.memberId} · Passed away {item.dateOfDeath ? new Date(item.dateOfDeath).toLocaleDateString("en-IN", { timeZone: "UTC" }) : "—"}</p><p className="mt-1 text-sm text-[var(--ljka-muted)]">{upper(item.member.district)} · {upper(item.member.tehsil)}</p></div></div><section className="mt-7 rounded-2xl border border-rose-100 bg-rose-50 p-5"><h2 className="font-bold text-[var(--ljka-primary)]">Death reason</h2><p className="mt-2 whitespace-pre-wrap leading-7 text-[var(--ljka-text)]">{upper(item.causeOfDeath)}</p></section><p className="mt-7 whitespace-pre-wrap leading-7 text-[var(--ljka-text)]">{upper(item.description, "")}</p>{item.familyInfo && <><h2 className="mt-7 text-lg font-bold text-[var(--ljka-primary)]">Family information</h2><p className="mt-2 whitespace-pre-wrap leading-7 text-[var(--ljka-text)]">{upper(item.familyInfo)}</p></>}<section className="mt-8 rounded-2xl bg-[var(--ljka-primary-bg)] p-5"><h2 className="font-bold text-[var(--ljka-primary)]">Public payment details</h2><dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="text-[var(--ljka-muted)]">UPI ID</dt><dd className="font-semibold">{upper(item.publicPayment?.upiId)}</dd></div><div><dt className="text-[var(--ljka-muted)]">Bank</dt><dd className="font-semibold">{upper(bank.bankName)}</dd></div><div><dt className="text-[var(--ljka-muted)]">Account holder</dt><dd className="font-semibold">{upper(bank.accountHolderName)}</dd></div><div><dt className="text-[var(--ljka-muted)]">Account number</dt><dd className="font-semibold">{upper(bank.accountNumber)}</dd></div><div><dt className="text-[var(--ljka-muted)]">IFSC code</dt><dd className="font-semibold">{upper(bank.ifsc)}</dd></div><div><dt className="text-[var(--ljka-muted)]">Branch</dt><dd className="font-semibold">{upper(bank.branchName)}</dd></div></dl>{item.qrCode?.secureUrl && <div className="mt-5 border-t border-[var(--ljka-border)] pt-4"><p className="text-sm font-bold text-[var(--ljka-primary)]">Scan to pay</p><img src={item.qrCode.secureUrl} alt="Sahyog payment QR code" className="mt-3 h-52 w-52 rounded-xl border bg-white object-contain p-3" /></div>}</section><p className="mt-8 flex items-center gap-2 text-xs leading-5 text-[var(--ljka-muted)]"><FaShieldAlt className="text-[var(--ljka-primary)]" /> Contact, KYC and donor details are never displayed publicly.</p></article><aside className="h-fit rounded-3xl border border-[var(--ljka-border-light)] bg-white p-6 shadow-[var(--ljka-shadow-sm)]"><p className="text-sm text-[var(--ljka-muted)]">Verified donations received</p><p className="mt-1 text-3xl font-bold text-[var(--ljka-primary)]">₹{received.toLocaleString("en-IN")}</p><p className="mt-1 text-sm text-[var(--ljka-muted)]">{item.donationSummary.count} verified donation{item.donationSummary.count === 1 ? "" : "s"}</p>{target && <><div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--ljka-primary-bg)]"><div className="h-full bg-[var(--ljka-gold)]" style={{ width: `${progress}%` }} /></div><p className="mt-2 text-sm text-[var(--ljka-muted)]">Target ₹{target.toLocaleString("en-IN")} · ₹{Math.max(0, target - received).toLocaleString("en-IN")} remaining</p></>}<form onSubmit={donate} className="mt-7 border-t border-[var(--ljka-border-light)] pt-6"><h2 className="font-bold text-[var(--ljka-primary)]">Offer Sahyog</h2><p className="mt-2 text-sm leading-6 text-[var(--ljka-muted)]">Payment processing is not yet connected. A submission is recorded as pending and never treated as payment success.</p><label className="mt-4 block text-sm font-medium text-[var(--ljka-text)]">Amount (₹)<input required min="1" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 w-full rounded-lg border border-[var(--ljka-border-light)] p-3" /></label><button className="mt-3 w-full rounded-lg bg-[var(--ljka-primary)] px-4 py-3 text-sm font-bold text-white">Record donation intent</button>{message && <p className="mt-3 text-sm text-[var(--ljka-muted)]">{message}</p>}</form></aside></section></main>;
// };
// export default SahyogDetails;
