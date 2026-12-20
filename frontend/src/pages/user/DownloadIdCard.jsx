import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import QRCode from "qrcode";
import { LJKAContext } from "../../context/LJKAContext";
import { upper } from "../../utils/displayText";

const DownloadIdCard = () => {
  const { user } = useContext(LJKAContext);

  const frontCardRef = useRef(null);
  const backCardRef = useRef(null);
  const [error, setError] = useState("");
  const [downloadRequested, setDownloadRequested] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);

  // Keep the desktop card artwork intact and scale the complete artwork as a
  // single unit on narrow screens. This avoids independently shrinking icons,
  // text and absolute-positioned sections.
  useEffect(() => {
    const updateScale = () => setPreviewScale(Math.min(1, Math.max(0.35, (window.innerWidth - 32) / 520)));
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const membershipPaid =
    user?.membershipPaymentStatus === "paid";

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const qrData = useMemo(() => {
    if (!user?.memberId) return "";
    return `${window.location.origin}/verify-member/${user.memberId}`;
  }, [user?.memberId]);

  const [qr, setQr] = useState("");

  useEffect(() => {
    if (!qrData) return;

    QRCode.toDataURL(qrData, {
      width: 400,
      margin: 1,
      errorCorrectionLevel: "H",
    })
      .then(setQr)
      .catch((err) => console.error("QR GENERATION ERROR:", err));
  }, [qrData]);

  const waitForImages = async (element) => {
    const images = Array.from(element.querySelectorAll("img"));

    await Promise.all(
      images.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) {
              resolve();
              return;
            }

            const done = () => {
              img.removeEventListener("load", done);
              img.removeEventListener("error", done);
              resolve();
            };

            img.addEventListener("load", done);
            img.addEventListener("error", done);
          })
      )
    );
  };

  // Preview cards live inside a scaled mobile container. PDF capture must not
  // inherit that transform, so each card is cloned onto an unscaled 520px
  // surface before html2canvas renders it.
  const captureFullSizeCard = async (card) => {
    const surface = document.createElement("div");
    const clone = card.cloneNode(true);
    surface.style.cssText = "position:fixed;left:-10000px;top:0;width:520px;height:328px;overflow:hidden;background:#fff;transform:none;z-index:-1;";
    clone.style.width = "520px";
    clone.style.height = `${520 / 1.586}px`;
    clone.style.transform = "none";
    surface.appendChild(clone);
    document.body.appendChild(surface);

    try {
      await waitForImages(clone);
      await new Promise((resolve) => requestAnimationFrame(resolve));
      return await html2canvas(clone, {
        scale: 4,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        logging: false,
        imageTimeout: 15000,
        removeContainer: true,
        windowWidth: 520,
        windowHeight: 328,
      });
    } finally {
      surface.remove();
    }
  };

  useEffect(() => {
    if (!user || !frontCardRef.current || !backCardRef.current || !qr) return;
    if (!downloadRequested) return;

    let cancelled = false;

    const autoDownload = async () => {
      try {
        if (cancelled) return;

        const frontCanvas = await captureFullSizeCard(frontCardRef.current);
        const backCanvas = await captureFullSizeCard(backCardRef.current);

        if (cancelled) return;

        const frontImage = frontCanvas.toDataURL("image/png", 1.0);
        const backImage = backCanvas.toDataURL("image/png", 1.0);

        // A4 portrait page.
        // Both the front and back card are placed on the SAME A4 page.
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4",
          compress: true,
        });

        const a4Width = 210;
        const a4Height = 297;

        // Standard ID-1 card size.
        const cardWidth = 85.6;
        const cardHeight = 54;

        const x = (a4Width - cardWidth) / 2;

        // Front and back cards stacked vertically on the A4 page.
        const frontY = 82;
        const backY = 161;

        pdf.addImage(
          frontImage,
          "PNG",
          x,
          frontY,
          cardWidth,
          cardHeight,
          undefined,
          "FAST"
        );

        pdf.addImage(
          backImage,
          "PNG",
          x,
          backY,
          cardWidth,
          cardHeight,
          undefined,
          "FAST"
        );

        const safeName =
          user?.fullName
            ?.replace(/[^a-z0-9]/gi, "_")
            ?.toLowerCase() || "member";

        pdf.save(`LJKA_ID_CARD_${safeName}.pdf`);

        // Keep the preview open in the current tab and restore the button.
        setTimeout(() => {
          setDownloadRequested(false);
        }, 300);
      } catch (err) {
        console.error("ID CARD AUTO DOWNLOAD ERROR:", err);
        setError(
          "Unable to download the ID card automatically. Please go back and try again."
        );
      }
    };

    autoDownload();

    return () => {
      cancelled = true;
    };
  }, [user, qr, downloadRequested]);

  if (!user) {
    return null;
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          fontFamily: "Arial, sans-serif",
          background: "#ffffff",
        }}
      >
        <p style={{ color: "#555", textAlign: "center", maxWidth: 420 }}>
          {error}
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        aria-label="ID card preview"
        style={{
          position: "relative",
          margin: "0 auto",
          padding: "32px 16px",
          width: "100%",
          maxWidth: "520px",
          boxSizing: "border-box",
        }}
      >
        <div className="mb-5 flex items-center justify-between gap-3"><div><p className="text-sm font-semibold text-[var(--ljka-gold-dark)]">LJKA</p><h1 className="text-2xl font-bold text-[var(--ljka-primary)]">ID Card</h1></div><button type="button" onClick={() => setDownloadRequested(true)} disabled={downloadRequested} className="rounded-lg bg-[var(--ljka-primary)] px-4 py-3 text-sm font-bold text-white disabled:opacity-60">{downloadRequested ? "Preparing download…" : "Download ID Card"}</button></div>
        <div style={{ height: `${(520 / 1.586 * 2 + 20) * previewScale}px` }}><div style={{ width: "520px", transform: `scale(${previewScale})`, transformOrigin: "top left" }}>
        {/* ================= FRONT CARD ================= */}
        <div
          ref={frontCardRef}
          style={{
            width: "520px",
            height: `${520 / 1.586}px`,
            position: "relative",
            overflow: "hidden",
            background: "#ffffff",
            borderRadius: "22px",
          }}
          className="relative overflow-hidden rounded-[22px] bg-white shadow-2xl"
        >
          <div className="absolute inset-x-0 top-0 h-[28%] bg-[var(--ljka-primary)]">
            <div className="absolute inset-0 opacity-[0.07]">
              <img
                src="/img/Lakhdatar_Logo.png"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            <div className="relative flex h-full items-center px-5">
              <img
                src="/img/Lakhdatar_Logo.png"
                alt="LJKA"
                crossOrigin="anonymous"
                className="h-16 w-16 object-contain"
              />

              <div className="ml-3 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
                  Official Member Identity Card
                </p>

                <h2 className="mt-1 text-base font-extrabold leading-tight">
                  Lakhdatar Jeevan
                </h2>

                <h2 className="text-base font-extrabold leading-tight">
                  Kalyan Association
                </h2>
              </div>
            </div>
          </div>

          <img
            src="/img/Lakhdatar_Logo.png"
            alt=""
            crossOrigin="anonymous"
            className="pointer-events-none absolute left-1/2 top-[58%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.045]"
          />

          <div className="absolute left-5 top-[34%]">
            <div className="flex h-[118px] w-[92px] items-center justify-center overflow-hidden rounded-xl border-2 border-[var(--ljka-gold)] bg-white shadow-md">
              <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--ljka-primary-bg)] px-2">
                <img
                  src="/img/Lakhdatar_Logo.png"
                  alt="LJKA Member"
                  crossOrigin="anonymous"
                  className="h-16 w-16 object-contain"
                />

                <p className="mt-2 text-[7px] font-extrabold uppercase tracking-[0.14em] text-[var(--ljka-primary)]">
                  LJKA MEMBER
                </p>
              </div>
            </div>

          </div>

          <div className="absolute left-[31%] right-4 top-[34%]">
            <div className="mb-2">
              <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-gray-400">
                Member Name
              </p>

              <p className="truncate text-lg font-extrabold text-[var(--ljka-primary)]">
                {upper(user.fullName)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-2">
              <div>
                <p className="text-[7px] font-bold uppercase text-gray-400">
                  Member ID
                </p>
                <p className="text-[11px] font-extrabold text-[var(--ljka-primary)]">
                  {user.memberId || "—"}
                </p>
              </div>

              <div>
                <p className="text-[7px] font-bold uppercase text-gray-400">
                  Gender
                </p>
                <p className="text-[11px] font-semibold capitalize text-gray-700">
                  {user.gender || "—"}
                </p>
              </div>

              <div>
                <p className="text-[7px] font-bold uppercase text-gray-400">
                  Date of Birth
                </p>
                <p className="text-[11px] font-semibold text-gray-700">
                  {formatDate(user.dob)}
                </p>
              </div>

              <div>
                <p className="text-[7px] font-bold uppercase text-gray-400">
                  Mobile
                </p>
                <p className="text-[11px] font-semibold text-gray-700">
                  {user.mobile || "—"}
                </p>
              </div>

              <div>
                <p className="text-[7px] font-bold uppercase text-gray-400">
                  State
                </p>
                <p className="truncate text-[11px] font-semibold text-gray-700">
                  {user.address?.stateName || "—"}
                </p>
              </div>

              <div>
                <p className="text-[7px] font-bold uppercase text-gray-400">
                  Employment
                </p>
                <p className="truncate text-[11px] font-semibold capitalize text-gray-700">
                  {user.employmentStatus || "—"}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex h-[15%] items-center justify-between bg-[var(--ljka-gold)] px-5">
            <div>
              <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-primary)]">
                Membership Status
              </p>

              <p className="text-[11px] font-extrabold uppercase text-[var(--ljka-primary)]">
                {membershipPaid ? "ACTIVE" : "INACTIVE"}
              </p>
            </div>

            <div className="text-right">
              <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-primary)]">
                {membershipPaid ? "Valid Until" : "Membership"}
              </p>

              <p className="text-[10px] font-extrabold uppercase text-[var(--ljka-primary)]">
                {membershipPaid
                  ? formatDate(user?.membershipExpiresAt)
                  : "Payment Pending"}
              </p>
            </div>
          </div>
        </div>

        {/* ================= BACK CARD ================= */}
        <div
          ref={backCardRef}
          style={{
            width: "520px",
            height: `${520 / 1.586}px`,
            position: "relative",
            overflow: "hidden",
            background: "#ffffff",
            borderRadius: "22px",
            marginTop: "20px",
          }}
          className="relative overflow-hidden rounded-[22px] bg-white shadow-2xl"
        >
          <div className="h-[24%] bg-[var(--ljka-primary)] px-5 py-3">
            <div className="flex items-center gap-3">
              <img
                src="/img/Lakhdatar_Logo.png"
                alt="LJKA"
                crossOrigin="anonymous"
                className="h-10 w-10 object-contain"
              />

              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-gold)]">
                  Lakhdatar Jeevan Kalyan Association
                </p>

                <p className="text-[8px] text-white/70">
                  Member Verification & Identity
                </p>
              </div>
            </div>
          </div>

          <img
            src="/img/Lakhdatar_Logo.png"
            alt=""
            crossOrigin="anonymous"
            className="pointer-events-none absolute left-1/2 top-[58%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.045]"
          />

          <div className="relative px-5 pt-4">
            <div className="grid grid-cols-[1fr_90px] gap-4">
              <div>
                <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-gray-400">
                  Member Address
                </p>

                <p className="mt-1 text-[9px] font-semibold capitalize leading-4 text-gray-700">
                  {user.address?.address || "—"}
                  {user.address?.townVillage
                    ? `, ${user.address.townVillage}`
                    : ""}
                  {user.address?.districtName
                    ? `, ${user.address.districtName}`
                    : ""}
                  {user.address?.stateName
                    ? `, ${user.address.stateName}`
                    : ""}
                  {user.address?.pincode
                    ? ` - ${user.address.pincode}`
                    : ""}
                </p>

                <div className="mt-3">
                  <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Occupation
                  </p>

                  <p className="text-[9px] font-semibold capitalize text-gray-700">
                    {upper(user.occupation)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center">
                {qr ? (
                  <img
                    src={qr}
                    alt="Member verification QR"
                    className="h-[72px] w-[72px]"
                  />
                ) : (
                  <div className="h-[72px] w-[72px] rounded bg-gray-100" />
                )}

                <p className="mt-1 text-center text-[6px] font-semibold uppercase text-gray-400">
                  Scan to verify
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
              <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-gray-400">
                Registered Nominee
              </p>

              <div className="mt-1 flex justify-between gap-4">
                <p className="text-[9px] font-bold text-gray-700">
                  {upper(user.nominee?.name)}
                </p>

                <p className="text-[9px] font-semibold capitalize text-gray-600">
                  {user.nominee?.relationship || "—"}
                </p>
              </div>
            </div>

            <p className="mt-3 text-[6.5px] leading-3 text-gray-400">
              This card is issued by Lakhdatar Jeevan Kalyan Association for
              identification of a registered member. This card remains the
              property of LJKA and may be withdrawn or invalidated according to
              applicable membership rules.
            </p>

            <div className="absolute bottom-[-34px] right-5 text-center">
              <div className="mb-1 w-20 border-b border-gray-400" />

              <p className="text-[6px] font-bold uppercase text-gray-400">
                Authorized Signatory
              </p>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-[10%] bg-[var(--ljka-gold)] px-5">
            <div className="flex h-full items-center justify-between">
              <p className="text-[7px] font-bold text-[var(--ljka-primary)]">
                www.ljka.in
              </p>

              <p className="text-[7px] font-bold text-[var(--ljka-primary)]">
                Member ID: {user.memberId || "—"}
              </p>
            </div>
          </div>
        </div></div></div>
      </div>
    </>
  );
};

export default DownloadIdCard;


// import React, {
//   useContext,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import html2canvas from "html2canvas-pro";
// import jsPDF from "jspdf";
// import QRCode from "qrcode";

// import { LJKAContext } from "../../context/LJKAContext";
// import { useLanguage } from "../../context/LanguageContext";
// import { upper } from "../../utils/displayText";

// // ======================================================
// // BILINGUAL ID CARD CONTENT
// // ======================================================

// const idCardContent = {
//   en: {
//     title: "ID Card",
//     preview: "ID card preview",
//     download: "Download ID Card",
//     preparing: "Preparing download…",

//     officialCard: "Official Member Identity Card",
//     associationLine1: "Lakhdatar Jeevan",
//     associationLine2: "Kalyan Association",
//     associationName: "Lakhdatar Jeevan Kalyan Association",
//     memberBadge: "LJKA MEMBER",

//     memberName: "Member Name",
//     memberId: "Member ID",
//     gender: "Gender",
//     dob: "Date of Birth",
//     mobile: "Mobile",
//     state: "State",
//     employment: "Employment",

//     membershipStatus: "Membership Status",
//     active: "ACTIVE",
//     inactive: "INACTIVE",
//     validUntil: "Valid Until",
//     membership: "Membership",
//     paymentPending: "Payment Pending",

//     verification: "Member Verification & Identity",
//     memberAddress: "Member Address",
//     occupation: "Occupation",
//     scanToVerify: "Scan to verify",
//     nominee: "Registered Nominee",
//     authorizedSignatory: "Authorized Signatory",

//     disclaimer:
//       "This card is issued by Lakhdatar Jeevan Kalyan Association for identification of a registered member. This card remains the property of LJKA and may be withdrawn or invalidated according to applicable membership rules.",

//     downloadError:
//       "Unable to download the ID card automatically. Please try again.",

//     genders: {
//       male: "Male",
//       female: "Female",
//       other: "Other",
//       transgender: "Transgender",
//     },

//     employmentTypes: {
//       employed: "Employed",
//       unemployed: "Unemployed",
//       "self employed": "Self Employed",
//       "self-employed": "Self Employed",
//       student: "Student",
//       retired: "Retired",
//       business: "Business",
//       government: "Government",
//       private: "Private",
//       "private job": "Private Job",
//       "government job": "Government Job",
//       homemaker: "Homemaker",
//       other: "Other",
//     },

//     relationships: {
//       father: "Father",
//       mother: "Mother",
//       husband: "Husband",
//       wife: "Wife",
//       son: "Son",
//       daughter: "Daughter",
//       brother: "Brother",
//       sister: "Sister",
//       spouse: "Spouse",
//       grandfather: "Grandfather",
//       grandmother: "Grandmother",
//       grandson: "Grandson",
//       granddaughter: "Granddaughter",
//       uncle: "Uncle",
//       aunt: "Aunt",
//       nephew: "Nephew",
//       niece: "Niece",
//       "father-in-law": "Father-in-law",
//       "mother-in-law": "Mother-in-law",
//       "brother-in-law": "Brother-in-law",
//       "sister-in-law": "Sister-in-law",
//       other: "Other",
//     },
//   },

//   hi: {
//     title: "पहचान पत्र",
//     preview: "पहचान पत्र का पूर्वावलोकन",
//     download: "पहचान पत्र डाउनलोड करें",
//     preparing: "डाउनलोड तैयार हो रहा है…",

//     officialCard: "आधिकारिक सदस्य पहचान पत्र",
//     associationLine1: "लखदातार जीवन",
//     associationLine2: "कल्याण एसोसिएशन",
//     associationName: "लखदातार जीवन कल्याण एसोसिएशन",
//     memberBadge: "LJKA सदस्य",

//     memberName: "सदस्य का नाम",
//     memberId: "सदस्य आईडी",
//     gender: "लिंग",
//     dob: "जन्म तिथि",
//     mobile: "मोबाइल",
//     state: "राज्य",
//     employment: "रोजगार की स्थिति",

//     membershipStatus: "सदस्यता की स्थिति",
//     active: "सक्रिय",
//     inactive: "निष्क्रिय",
//     validUntil: "वैधता की अंतिम तिथि",
//     membership: "सदस्यता",
//     paymentPending: "भुगतान लंबित",

//     verification: "सदस्य सत्यापन एवं पहचान",
//     memberAddress: "सदस्य का पता",
//     occupation: "व्यवसाय",
//     scanToVerify: "सत्यापन हेतु स्कैन करें",
//     nominee: "पंजीकृत नामांकित व्यक्ति",
//     authorizedSignatory: "अधिकृत हस्ताक्षरकर्ता",

//     disclaimer:
//       "यह पहचान पत्र लखदातार जीवन कल्याण एसोसिएशन द्वारा पंजीकृत सदस्य की पहचान हेतु जारी किया गया है। यह कार्ड LJKA की संपत्ति है तथा लागू सदस्यता नियमों के अनुसार इसे वापस लिया या अमान्य किया जा सकता है।",

//     downloadError:
//       "पहचान पत्र डाउनलोड नहीं हो सका। कृपया पुनः प्रयास करें।",

//     genders: {
//       male: "पुरुष",
//       female: "महिला",
//       other: "अन्य",
//       transgender: "ट्रांसजेंडर",
//     },

//     employmentTypes: {
//       employed: "नौकरीपेशा",
//       unemployed: "बेरोजगार",
//       "self employed": "स्वरोजगार",
//       "self-employed": "स्वरोजगार",
//       student: "विद्यार्थी",
//       retired: "सेवानिवृत्त",
//       business: "व्यवसाय",
//       government: "सरकारी",
//       private: "निजी",
//       "private job": "निजी नौकरी",
//       "government job": "सरकारी नौकरी",
//       homemaker: "गृहिणी",
//       other: "अन्य",
//     },

//     relationships: {
//       father: "पिता",
//       mother: "माता",
//       husband: "पति",
//       wife: "पत्नी",
//       son: "पुत्र",
//       daughter: "पुत्री",
//       brother: "भाई",
//       sister: "बहन",
//       spouse: "जीवनसाथी",
//       grandfather: "दादा/नाना",
//       grandmother: "दादी/नानी",
//       grandson: "पोता/नाती",
//       granddaughter: "पोती/नातिन",
//       uncle: "चाचा/मामा",
//       aunt: "चाची/मौसी",
//       nephew: "भतीजा/भांजा",
//       niece: "भतीजी/भांजी",
//       "father-in-law": "ससुर",
//       "mother-in-law": "सास",
//       "brother-in-law": "साला/देवर",
//       "sister-in-law": "साली/ननद",
//       other: "अन्य",
//     },
//   },
// };

// const CARD_WIDTH = 520;
// const CARD_HEIGHT = CARD_WIDTH / 1.586;

// // ======================================================
// // ID CARD COMPONENT
// // ======================================================

// const DownloadIdCard = () => {
//   const { user } = useContext(LJKAContext);
//   const { language } = useLanguage();

//   const content = idCardContent[language] || idCardContent.hi;
//   const locale = language === "en" ? "en-IN" : "hi-IN";

//   const frontCardRef = useRef(null);
//   const backCardRef = useRef(null);

//   const [error, setError] = useState("");
//   const [downloadRequested, setDownloadRequested] = useState(false);
//   const [previewScale, setPreviewScale] = useState(1);
//   const [qr, setQr] = useState("");

//   // ======================================================
//   // RESPONSIVE CARD PREVIEW
//   // ======================================================

//   useEffect(() => {
//     const updateScale = () => {
//       setPreviewScale(
//         Math.min(
//           1,
//           Math.max(0.35, (window.innerWidth - 32) / CARD_WIDTH)
//         )
//       );
//     };

//     updateScale();

//     window.addEventListener("resize", updateScale);

//     return () => {
//       window.removeEventListener("resize", updateScale);
//     };
//   }, []);

//   // ======================================================
//   // MEMBERSHIP STATUS
//   // ======================================================

//   const membershipPaid =
//     user?.membershipPaymentStatus === "paid";

//   // ======================================================
//   // DATE FORMAT
//   // ======================================================

//   const formatDate = (date) => {
//     if (!date) return "—";

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//       return "—";
//     }

//     return parsedDate.toLocaleDateString(locale, {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // ======================================================
//   // TRANSLATE DATABASE ENUM VALUES
//   // ======================================================

//   const translateValue = (value, dictionary = {}) => {
//     if (!value) return "—";

//     const normalized = String(value)
//       .trim()
//       .toLowerCase()
//       .replace(/_/g, " ");

//     return dictionary[normalized] || value;
//   };

//   // ======================================================
//   // MEMBER VERIFICATION QR
//   // ======================================================

//   const qrData = useMemo(() => {
//     if (!user?.memberId) return "";

//     return `${window.location.origin}/verify-member/${user.memberId}`;
//   }, [user?.memberId]);

//   useEffect(() => {
//     let cancelled = false;

//     setQr("");

//     if (!qrData) return;

//     QRCode.toDataURL(qrData, {
//       width: 400,
//       margin: 1,
//       errorCorrectionLevel: "H",
//     })
//       .then((dataUrl) => {
//         if (!cancelled) {
//           setQr(dataUrl);
//         }
//       })
//       .catch((err) => {
//         console.error("QR GENERATION ERROR:", err);

//         if (!cancelled) {
//           setError(content.downloadError);
//           setDownloadRequested(false);
//         }
//       });

//     return () => {
//       cancelled = true;
//     };
//   }, [qrData]);

//   // ======================================================
//   // WAIT FOR CARD IMAGES
//   // ======================================================

//   const waitForImages = async (element) => {
//     const images = Array.from(
//       element.querySelectorAll("img")
//     );

//     await Promise.all(
//       images.map(
//         (img) =>
//           new Promise((resolve) => {
//             if (img.complete) {
//               resolve();
//               return;
//             }

//             const done = () => {
//               img.removeEventListener("load", done);
//               img.removeEventListener("error", done);
//               resolve();
//             };

//             img.addEventListener("load", done);
//             img.addEventListener("error", done);
//           })
//       )
//     );
//   };

//   // ======================================================
//   // CAPTURE FULL-SIZE CARD FOR PDF
//   // ======================================================

//   const captureFullSizeCard = async (card) => {
//     const surface = document.createElement("div");
//     const clone = card.cloneNode(true);

//     surface.style.cssText = `
//       position: fixed;
//       left: -10000px;
//       top: 0;
//       width: ${CARD_WIDTH}px;
//       height: ${CARD_HEIGHT}px;
//       overflow: hidden;
//       background: #ffffff;
//       transform: none;
//       z-index: -1;
//     `;

//     clone.style.width = `${CARD_WIDTH}px`;
//     clone.style.height = `${CARD_HEIGHT}px`;
//     clone.style.transform = "none";
//     clone.style.margin = "0";

//     surface.appendChild(clone);
//     document.body.appendChild(surface);

//     try {
//       await waitForImages(clone);

//       if (document.fonts?.ready) {
//         await document.fonts.ready;
//       }

//       await new Promise((resolve) =>
//         requestAnimationFrame(resolve)
//       );

//       return await html2canvas(clone, {
//         scale: 4,
//         useCORS: true,
//         allowTaint: false,
//         backgroundColor: "#ffffff",
//         logging: false,
//         imageTimeout: 15000,
//         removeContainer: true,
//         windowWidth: CARD_WIDTH,
//         windowHeight: Math.ceil(CARD_HEIGHT),
//       });
//     } finally {
//       surface.remove();
//     }
//   };

//   // ======================================================
//   // DOWNLOAD BILINGUAL ID CARD PDF
//   // ======================================================

//   useEffect(() => {
//     if (!downloadRequested) return;

//     if (
//       !user ||
//       !frontCardRef.current ||
//       !backCardRef.current ||
//       !qr
//     ) {
//       return;
//     }

//     let cancelled = false;

//     const autoDownload = async () => {
//       try {
//         const frontCanvas = await captureFullSizeCard(
//           frontCardRef.current
//         );

//         const backCanvas = await captureFullSizeCard(
//           backCardRef.current
//         );

//         if (cancelled) return;

//         const frontImage = frontCanvas.toDataURL(
//           "image/png",
//           1.0
//         );

//         const backImage = backCanvas.toDataURL(
//           "image/png",
//           1.0
//         );

//         // A4 portrait PDF.
//         const pdf = new jsPDF({
//           orientation: "portrait",
//           unit: "mm",
//           format: "a4",
//           compress: true,
//         });

//         const a4Width = 210;

//         // Standard ID-1 card dimensions.
//         const cardWidth = 85.6;
//         const cardHeight = 54;

//         const x = (a4Width - cardWidth) / 2;

//         // Front and back on the same A4 page.
//         const frontY = 82;
//         const backY = 161;

//         pdf.addImage(
//           frontImage,
//           "PNG",
//           x,
//           frontY,
//           cardWidth,
//           cardHeight,
//           undefined,
//           "FAST"
//         );

//         pdf.addImage(
//           backImage,
//           "PNG",
//           x,
//           backY,
//           cardWidth,
//           cardHeight,
//           undefined,
//           "FAST"
//         );

//         const safeName =
//           user?.fullName
//             ?.replace(/[^a-z0-9]/gi, "_")
//             ?.toLowerCase() || "member";

//         pdf.save(`LJKA_ID_CARD_${safeName}.pdf`);

//         setDownloadRequested(false);
//       } catch (err) {
//         console.error("ID CARD AUTO DOWNLOAD ERROR:", err);

//         if (!cancelled) {
//           setError(content.downloadError);
//           setDownloadRequested(false);
//         }
//       }
//     };

//     autoDownload();

//     return () => {
//       cancelled = true;
//     };
//   }, [user, qr, downloadRequested, language]);

//   // ======================================================
//   // NO USER
//   // ======================================================

//   if (!user) {
//     return null;
//   }

//   // ======================================================
//   // ERROR SCREEN
//   // ======================================================

//   if (error) {
//     return (
//       <div
//         className="flex min-h-[70vh] items-center justify-center bg-white px-6"
//       >
//         <div className="text-center">
//           <p className="text-sm text-gray-600">
//             {error}
//           </p>

//           <button
//             type="button"
//             onClick={() => {
//               setError("");
//               setDownloadRequested(false);
//             }}
//             className="mt-4 rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white"
//           >
//             {language === "en" ? "Try Again" : "पुनः प्रयास करें"}
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       aria-label={content.preview}
//       style={{
//         position: "relative",
//         margin: "0 auto",
//         padding: "32px 16px",
//         width: "100%",
//         maxWidth: "552px",
//         boxSizing: "border-box",
//       }}
//     >
//       {/* ============================================== */}
//       {/* PAGE HEADER */}
//       {/* ============================================== */}

//       <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <p className="text-sm font-semibold text-[var(--ljka-gold-dark)]">
//             LJKA
//           </p>

//           <h1 className="text-2xl font-bold text-[var(--ljka-primary)]">
//             {content.title}
//           </h1>
//         </div>

//         <button
//           type="button"
//           onClick={() => setDownloadRequested(true)}
//           disabled={downloadRequested || !qr}
//           className="rounded-lg bg-[var(--ljka-primary)] px-4 py-3 text-sm font-bold text-white disabled:opacity-60"
//         >
//           {downloadRequested
//             ? content.preparing
//             : content.download}
//         </button>
//       </div>

//       {/* ============================================== */}
//       {/* RESPONSIVE PREVIEW CONTAINER */}
//       {/* ============================================== */}

//       <div
//         style={{
//           height: `${(CARD_HEIGHT * 2 + 20) * previewScale}px`,
//         }}
//       >
//         <div
//           style={{
//             width: `${CARD_WIDTH}px`,
//             transform: `scale(${previewScale})`,
//             transformOrigin: "top left",
//           }}
//         >
//           {/* ========================================== */}
//           {/* FRONT CARD */}
//           {/* ========================================== */}

//           <div
//             ref={frontCardRef}
//             style={{
//               width: `${CARD_WIDTH}px`,
//               height: `${CARD_HEIGHT}px`,
//               position: "relative",
//               overflow: "hidden",
//               background: "#ffffff",
//               borderRadius: "22px",
//             }}
//             className="relative overflow-hidden rounded-[22px] bg-white shadow-2xl"
//           >
//             {/* CARD HEADER */}

//             <div className="absolute inset-x-0 top-0 h-[28%] bg-[var(--ljka-primary)]">
//               <div className="absolute inset-0 opacity-[0.07]">
//                 <img
//                   src="/img/Lakhdatar_Logo.png"
//                   alt=""
//                   className="h-full w-full object-cover"
//                 />
//               </div>

//               <div className="relative flex h-full items-center px-5">
//                 <img
//                   src="/img/Lakhdatar_Logo.png"
//                   alt="LJKA"
//                   crossOrigin="anonymous"
//                   className="h-16 w-16 object-contain"
//                 />

//                 <div className="ml-3 text-white">
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ljka-gold)]">
//                     {content.officialCard}
//                   </p>

//                   <h2 className="mt-1 text-base font-extrabold leading-tight">
//                     {content.associationLine1}
//                   </h2>

//                   <h2 className="text-base font-extrabold leading-tight">
//                     {content.associationLine2}
//                   </h2>
//                 </div>
//               </div>
//             </div>

//             {/* WATERMARK */}

//             <img
//               src="/img/Lakhdatar_Logo.png"
//               alt=""
//               crossOrigin="anonymous"
//               className="pointer-events-none absolute left-1/2 top-[58%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.045]"
//             />

//             {/* MEMBER LOGO */}

//             <div className="absolute left-5 top-[34%]">
//               <div className="flex h-[118px] w-[92px] items-center justify-center overflow-hidden rounded-xl border-2 border-[var(--ljka-gold)] bg-white shadow-md">
//                 <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--ljka-primary-bg)] px-2">
//                   <img
//                     src="/img/Lakhdatar_Logo.png"
//                     alt="LJKA Member"
//                     crossOrigin="anonymous"
//                     className="h-16 w-16 object-contain"
//                   />

//                   <p className="mt-2 text-[7px] font-extrabold uppercase tracking-[0.14em] text-[var(--ljka-primary)]">
//                     {content.memberBadge}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* MEMBER DETAILS */}

//             <div className="absolute left-[31%] right-4 top-[34%]">
//               <div className="mb-2">
//                 <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-gray-400">
//                   {content.memberName}
//                 </p>

//                 <p className="truncate text-lg font-extrabold text-[var(--ljka-primary)]">
//                   {upper(user.fullName)}
//                 </p>
//               </div>

//               <div className="grid grid-cols-2 gap-x-5 gap-y-2">
//                 {/* MEMBER ID */}

//                 <div>
//                   <p className="text-[7px] font-bold uppercase text-gray-400">
//                     {content.memberId}
//                   </p>

//                   <p className="text-[11px] font-extrabold text-[var(--ljka-primary)]">
//                     {user.memberId || "—"}
//                   </p>
//                 </div>

//                 {/* GENDER */}

//                 <div>
//                   <p className="text-[7px] font-bold uppercase text-gray-400">
//                     {content.gender}
//                   </p>

//                   <p className="text-[11px] font-semibold capitalize text-gray-700">
//                     {translateValue(
//                       user.gender,
//                       content.genders
//                     )}
//                   </p>
//                 </div>

//                 {/* DATE OF BIRTH */}

//                 <div>
//                   <p className="text-[7px] font-bold uppercase text-gray-400">
//                     {content.dob}
//                   </p>

//                   <p className="text-[11px] font-semibold text-gray-700">
//                     {formatDate(user.dob)}
//                   </p>
//                 </div>

//                 {/* MOBILE */}

//                 <div>
//                   <p className="text-[7px] font-bold uppercase text-gray-400">
//                     {content.mobile}
//                   </p>

//                   <p className="text-[11px] font-semibold text-gray-700">
//                     {user.mobile || "—"}
//                   </p>
//                 </div>

//                 {/* STATE */}

//                 <div>
//                   <p className="text-[7px] font-bold uppercase text-gray-400">
//                     {content.state}
//                   </p>

//                   <p className="truncate text-[11px] font-semibold text-gray-700">
//                     {user.address?.stateName || "—"}
//                   </p>
//                 </div>

//                 {/* EMPLOYMENT */}

//                 <div>
//                   <p className="text-[7px] font-bold uppercase text-gray-400">
//                     {content.employment}
//                   </p>

//                   <p className="truncate text-[11px] font-semibold capitalize text-gray-700">
//                     {translateValue(
//                       user.employmentStatus,
//                       content.employmentTypes
//                     )}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* MEMBERSHIP STATUS FOOTER */}

//             <div className="absolute inset-x-0 bottom-0 flex h-[15%] items-center justify-between bg-[var(--ljka-gold)] px-5">
//               <div>
//                 <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-primary)]">
//                   {content.membershipStatus}
//                 </p>

//                 <p className="text-[11px] font-extrabold uppercase text-[var(--ljka-primary)]">
//                   {membershipPaid
//                     ? content.active
//                     : content.inactive}
//                 </p>
//               </div>

//               <div className="text-right">
//                 <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-primary)]">
//                   {membershipPaid
//                     ? content.validUntil
//                     : content.membership}
//                 </p>

//                 <p className="text-[10px] font-extrabold uppercase text-[var(--ljka-primary)]">
//                   {membershipPaid
//                     ? formatDate(user.membershipExpiresAt)
//                     : content.paymentPending}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* ========================================== */}
//           {/* BACK CARD */}
//           {/* ========================================== */}

//           <div
//             ref={backCardRef}
//             style={{
//               width: `${CARD_WIDTH}px`,
//               height: `${CARD_HEIGHT}px`,
//               position: "relative",
//               overflow: "hidden",
//               background: "#ffffff",
//               borderRadius: "22px",
//               marginTop: "20px",
//             }}
//             className="relative overflow-hidden rounded-[22px] bg-white shadow-2xl"
//           >
//             {/* BACK CARD HEADER */}

//             <div className="h-[24%] bg-[var(--ljka-primary)] px-5 py-3">
//               <div className="flex items-center gap-3">
//                 <img
//                   src="/img/Lakhdatar_Logo.png"
//                   alt="LJKA"
//                   crossOrigin="anonymous"
//                   className="h-10 w-10 object-contain"
//                 />

//                 <div>
//                   <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--ljka-gold)]">
//                     {content.associationName}
//                   </p>

//                   <p className="text-[8px] text-white/70">
//                     {content.verification}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* BACK CARD WATERMARK */}

//             <img
//               src="/img/Lakhdatar_Logo.png"
//               alt=""
//               crossOrigin="anonymous"
//               className="pointer-events-none absolute left-1/2 top-[58%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.045]"
//             />

//             {/* ADDRESS AND QR */}

//             <div className="relative px-5 pt-4">
//               <div className="grid grid-cols-[1fr_90px] gap-4">
//                 <div>
//                   <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-gray-400">
//                     {content.memberAddress}
//                   </p>

//                   <p className="mt-1 text-[9px] font-semibold capitalize leading-4 text-gray-700">
//                     {user.address?.address || "—"}

//                     {user.address?.townVillage
//                       ? `, ${user.address.townVillage}`
//                       : ""}

//                     {user.address?.districtName
//                       ? `, ${user.address.districtName}`
//                       : ""}

//                     {user.address?.stateName
//                       ? `, ${user.address.stateName}`
//                       : ""}

//                     {user.address?.pincode
//                       ? ` - ${user.address.pincode}`
//                       : ""}
//                   </p>

//                   {/* OCCUPATION */}

//                   <div className="mt-3">
//                     <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-gray-400">
//                       {content.occupation}
//                     </p>

//                     <p className="text-[9px] font-semibold capitalize text-gray-700">
//                       {upper(user.occupation)}
//                     </p>
//                   </div>
//                 </div>

//                 {/* QR CODE */}

//                 <div className="flex flex-col items-center">
//                   {qr ? (
//                     <img
//                       src={qr}
//                       alt="Member verification QR"
//                       className="h-[72px] w-[72px]"
//                     />
//                   ) : (
//                     <div className="h-[72px] w-[72px] rounded bg-gray-100" />
//                   )}

//                   <p className="mt-1 text-center text-[6px] font-semibold uppercase text-gray-400">
//                     {content.scanToVerify}
//                   </p>
//                 </div>
//               </div>

//               {/* REGISTERED NOMINEE */}

//               <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
//                 <p className="text-[7px] font-bold uppercase tracking-[0.15em] text-gray-400">
//                   {content.nominee}
//                 </p>

//                 <div className="mt-1 flex justify-between gap-4">
//                   <p className="text-[9px] font-bold text-gray-700">
//                     {upper(user.nominee?.name)}
//                   </p>

//                   <p className="text-[9px] font-semibold capitalize text-gray-600">
//                     {translateValue(
//                       user.nominee?.relationship,
//                       content.relationships
//                     )}
//                   </p>
//                 </div>
//               </div>

//               {/* DISCLAIMER */}

//               <p className="mt-3 text-[6.5px] leading-3 text-gray-400">
//                 {content.disclaimer}
//               </p>

//               {/* AUTHORIZED SIGNATORY */}

//               <div className="absolute bottom-[-34px] right-5 text-center">
//                 <div className="mb-1 w-20 border-b border-gray-400" />

//                 <p className="text-[6px] font-bold uppercase text-gray-400">
//                   {content.authorizedSignatory}
//                 </p>
//               </div>
//             </div>

//             {/* BACK CARD FOOTER */}

//             <div className="absolute inset-x-0 bottom-0 h-[10%] bg-[var(--ljka-gold)] px-5">
//               <div className="flex h-full items-center justify-between">
//                 <p className="text-[7px] font-bold text-[var(--ljka-primary)]">
//                   www.ljka.in
//                 </p>

//                 <p className="text-[7px] font-bold text-[var(--ljka-primary)]">
//                   {content.memberId}: {user.memberId || "—"}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DownloadIdCard;