import React, { useContext, useEffect, useState } from "react";
import { FaClipboardCheck } from "react-icons/fa";
import { LJKAContext } from "../../context/LJKAContext";
import { useLanguage } from "../../context/LanguageContext";
import { toastError, toastSuccess } from "../../utils/toast";

const claimContent = {
  en: {
    title: "Raise Claim",
    heading: "Submit a death assistance claim",
    description:
      "If a member has passed away, provide the required details. Superadmin will review the claim before any assistance is processed.",

    dateOfDeath: "Date of death",
    causeOfDeath: "Cause of death",
    placeOfDeath: "Place of death",
    nomineeMobile: "Nominee mobile",
    contactMobile: "Your contact mobile",
    address: "Current address",

    confirmation:
      "I confirm that I am submitting this claim from the affected member’s own LJKA account and that the information is correct.",

    submit: "Submit claim",
    submitting: "Submitting…",
    submittedClaims: "Your submitted claims",
    submitted: "Submitted",
    adminNote: "Admin note",
    noClaims: "No claims submitted yet.",

    loadError: "Unable to load your previous claims.",
    dateRequired: "Date of death is required.",
    futureDate: "Date of death cannot be in the future.",
    nomineeMobileError:
      "Nominee mobile must be a valid 10-digit number.",
    contactMobileError:
      "Your contact mobile must be a valid 10-digit number.",
    confirmationError:
      "Please confirm the claim details before submitting.",
    submitError: "Unable to submit claim.",
    submitSuccess:
      "Claim is submitted successfully. Waiting for approval.",

    statuses: {
      pending: "Pending",
      approved: "Approved",
      rejected: "Rejected",
      under_review: "Under Review",
      processing: "Processing",
      completed: "Completed",
      submitted: "Submitted",
    },
  },

  hi: {
    title: "सहायता दावा",
    heading: "मृत्यु सहायता हेतु दावा प्रस्तुत करें",
    description:
      "यदि किसी सदस्य का निधन हो गया है, तो आवश्यक विवरण भरें। सहायता प्रक्रिया शुरू करने से पहले सुपरएडमिन दावे की समीक्षा करेंगे।",

    dateOfDeath: "मृत्यु की तिथि",
    causeOfDeath: "मृत्यु का कारण",
    placeOfDeath: "मृत्यु का स्थान",
    nomineeMobile: "नामांकित व्यक्ति का मोबाइल नंबर",
    contactMobile: "आपका संपर्क मोबाइल नंबर",
    address: "वर्तमान पता",

    confirmation:
      "मैं पुष्टि करता/करती हूँ कि मैं यह दावा संबंधित सदस्य के स्वयं के LJKA खाते से प्रस्तुत कर रहा/रही हूँ और दी गई सभी जानकारी सही है।",

    submit: "दावा प्रस्तुत करें",
    submitting: "दावा प्रस्तुत हो रहा है…",
    submittedClaims: "आपके प्रस्तुत दावे",
    submitted: "प्रस्तुत करने की तिथि",
    adminNote: "एडमिन की टिप्पणी",
    noClaims: "अभी तक कोई दावा प्रस्तुत नहीं किया गया है।",

    loadError: "आपके पिछले दावों को लोड नहीं किया जा सका।",
    dateRequired: "मृत्यु की तिथि भरना आवश्यक है।",
    futureDate: "मृत्यु की तिथि भविष्य की नहीं हो सकती।",
    nomineeMobileError:
      "नामांकित व्यक्ति का मोबाइल नंबर 10 अंकों का मान्य नंबर होना चाहिए।",
    contactMobileError:
      "आपका संपर्क मोबाइल नंबर 10 अंकों का मान्य नंबर होना चाहिए।",
    confirmationError:
      "कृपया दावा प्रस्तुत करने से पहले विवरण की पुष्टि करें।",
    submitError: "दावा प्रस्तुत नहीं किया जा सका।",
    submitSuccess:
      "दावा सफलतापूर्वक प्रस्तुत कर दिया गया है। स्वीकृति की प्रतीक्षा है।",

    statuses: {
      pending: "लंबित",
      approved: "स्वीकृत",
      rejected: "अस्वीकृत",
      under_review: "समीक्षाधीन",
      processing: "प्रक्रियाधीन",
      completed: "पूर्ण",
      submitted: "प्रस्तुत",
    },
  },
};

const emptyForm = {
  dateOfDeath: "",
  causeOfDeath: "",
  placeOfDeath: "",
  nomineeMobile: "",
  contactMobile: "",
  address: "",
};

const RaiseClaim = () => {
  const { backendUrl, token, user } = useContext(LJKAContext);
  const { language } = useLanguage();

  const content = claimContent[language] || claimContent.hi;
  const locale = language === "en" ? "en-IN" : "hi-IN";

  const [form, setForm] = useState(emptyForm);
  const [claims, setClaims] = useState([]);
  const [saving, setSaving] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [draftReady, setDraftReady] = useState(false);

  const draftOwner =
    user?._id || user?.id || user?.email || "current";

  const draftKey = `ljka_claim_draft:${draftOwner}`;

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // ======================================================
  // LOAD PREVIOUS CLAIMS
  // ======================================================

  const load = () => {
    fetch(`${backendUrl}/api/user/claims`, { headers })
      .then((response) =>
        response.ok ? response.json() : Promise.reject()
      )
      .then((data) => setClaims(data.claims || []))
      .catch(() => toastError(content.loadError));
  };

  useEffect(() => {
    load();
  }, [backendUrl, token]);

  // ======================================================
  // RESTORE SAVED DRAFT
  // ======================================================

  useEffect(() => {
    try {
      const saved = localStorage.getItem(draftKey);

      if (saved) {
        const draft = JSON.parse(saved);

        setForm({
          ...emptyForm,
          ...(draft.form || {}),
        });

        setConfirmed(Boolean(draft.confirmed));
      }
    } catch (error) {
      console.error("Failed to restore claim draft:", error);
    } finally {
      setDraftReady(true);
    }
  }, [draftKey]);

  // ======================================================
  // AUTOMATICALLY SAVE DRAFT
  // ======================================================

  useEffect(() => {
    if (!draftReady) return;

    try {
      const hasDraft = Object.values(form).some((value) =>
        String(value).trim()
      );

      if (hasDraft) {
        localStorage.setItem(
          draftKey,
          JSON.stringify({ form, confirmed })
        );
      } else {
        localStorage.removeItem(draftKey);
      }
    } catch (error) {
      console.error("Failed to save claim draft:", error);
    }
  }, [confirmed, draftKey, draftReady, form]);

  const set = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  // ======================================================
  // TRANSLATE CLAIM STATUS
  // ======================================================

  const getStatusLabel = (status) => {
    const normalized = String(status || "pending")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "_");

    return (
      content.statuses[normalized] ||
      normalized.replace(/_/g, " ")
    );
  };

  // ======================================================
  // SUBMIT CLAIM
  // ======================================================

  const submit = async (event) => {
    event.preventDefault();

    if (!form.dateOfDeath) {
      toastError(content.dateRequired);
      return;
    }

    if (new Date(`${form.dateOfDeath}T00:00:00`) > new Date()) {
      toastError(content.futureDate);
      return;
    }

    if (
      form.nomineeMobile &&
      !/^[6-9]\d{9}$/.test(form.nomineeMobile)
    ) {
      toastError(content.nomineeMobileError);
      return;
    }

    if (
      form.contactMobile &&
      !/^[6-9]\d{9}$/.test(form.contactMobile)
    ) {
      toastError(content.contactMobileError);
      return;
    }

    if (!confirmed) {
      toastError(content.confirmationError);
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `${backendUrl}/api/user/claims`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            ...form,
            confirmed: true,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || content.submitError);
      }

      localStorage.removeItem(draftKey);

      setForm(emptyForm);
      setConfirmed(false);

      toastSuccess(content.submitSuccess);

      load();
    } catch (error) {
      toastError(error.message || content.submitError);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--ljka-bg)]">
      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
        <div className="rounded-3xl border border-[var(--ljka-border-light)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">

          {/* HEADER */}
          <div className="flex gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[var(--ljka-primary-bg)] text-2xl text-[var(--ljka-primary)]">
              <FaClipboardCheck />
            </span>

            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--ljka-gold-dark)]">
                {content.title}
              </p>

              <h1 className="mt-1 text-2xl font-bold text-[var(--ljka-primary)]">
                {content.heading}
              </h1>

              <p className="mt-2 text-sm text-[var(--ljka-muted)]">
                {content.description}
              </p>
            </div>
          </div>

          {/* CLAIM FORM */}
          <form
            noValidate
            onSubmit={submit}
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            <label className="text-sm font-semibold">
              {content.dateOfDeath}

              <input
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                value={form.dateOfDeath}
                onChange={(event) =>
                  set("dateOfDeath", event.target.value)
                }
                className="mt-2 w-full rounded-lg border p-3"
              />
            </label>

            <label className="text-sm font-semibold">
              {content.causeOfDeath}

              <input
                value={form.causeOfDeath}
                onChange={(event) =>
                  set(
                    "causeOfDeath",
                    event.target.value.toUpperCase()
                  )
                }
                className="mt-2 w-full rounded-lg border p-3"
              />
            </label>

            <label className="text-sm font-semibold">
              {content.placeOfDeath}

              <input
                value={form.placeOfDeath}
                onChange={(event) =>
                  set(
                    "placeOfDeath",
                    event.target.value.toUpperCase()
                  )
                }
                className="mt-2 w-full rounded-lg border p-3"
              />
            </label>

            <label className="text-sm font-semibold">
              {content.nomineeMobile}

              <input
                inputMode="numeric"
                maxLength={10}
                value={form.nomineeMobile}
                onChange={(event) =>
                  set(
                    "nomineeMobile",
                    event.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                className="mt-2 w-full rounded-lg border p-3"
              />
            </label>

            <label className="text-sm font-semibold">
              {content.contactMobile}

              <input
                inputMode="numeric"
                maxLength={10}
                value={form.contactMobile}
                onChange={(event) =>
                  set(
                    "contactMobile",
                    event.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                className="mt-2 w-full rounded-lg border p-3"
              />
            </label>

            <label className="text-sm font-semibold sm:col-span-2">
              {content.address}

              <textarea
                value={form.address}
                onChange={(event) =>
                  set("address", event.target.value.toUpperCase())
                }
                className="mt-2 min-h-20 w-full rounded-lg border p-3"
              />
            </label>

            {/* CONFIRMATION */}
            <label className="flex items-start gap-3 rounded-xl border border-[var(--ljka-border-light)] bg-[var(--ljka-primary-bg)] p-4 text-sm font-medium sm:col-span-2">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) =>
                  setConfirmed(event.target.checked)
                }
                className="mt-1"
              />

              {content.confirmation}
            </label>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white sm:col-span-2 disabled:opacity-60"
            >
              {saving ? content.submitting : content.submit}
            </button>
          </form>

          {/* PREVIOUS CLAIMS */}
          <h2 className="mt-10 text-lg font-bold text-[var(--ljka-primary)]">
            {content.submittedClaims}
          </h2>

          <div className="mt-4 grid gap-3">
            {claims.map((claim) => (
              <article
                key={claim._id}
                className="rounded-2xl border border-[var(--ljka-border-light)] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase text-[var(--ljka-gold-dark)]">
                      {claim.claimId}
                    </p>

                    <p className="mt-1 text-sm text-[var(--ljka-muted)]">
                      {content.submitted}{" "}
                      {new Date(claim.createdAt).toLocaleString(locale)}
                    </p>
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase">
                    {getStatusLabel(claim.status)}
                  </span>
                </div>

                {claim.adminNotes && (
                  <p className="mt-3 text-sm text-[var(--ljka-muted)]">
                    {content.adminNote}: {claim.adminNotes}
                  </p>
                )}
              </article>
            ))}

            {!claims.length && (
              <p className="text-sm text-[var(--ljka-muted)]">
                {content.noClaims}
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default RaiseClaim;

// import React, { useContext, useEffect, useState } from "react";
// import { FaClipboardCheck } from "react-icons/fa";
// import { LJKAContext } from "../../context/LJKAContext";
// import { toastError, toastSuccess } from "../../utils/toast";

// const emptyForm = {
//   dateOfDeath: "",
//   causeOfDeath: "",
//   placeOfDeath: "",
//   nomineeMobile: "",
//   contactMobile: "",
//   address: "",
// };

// const RaiseClaim = () => {
//   const { backendUrl, token, user } = useContext(LJKAContext);
//   const [form, setForm] = useState(emptyForm);
//   const [claims, setClaims] = useState([]);
//   const [saving, setSaving] = useState(false);
//   const [confirmed, setConfirmed] = useState(false);
//   const [draftReady, setDraftReady] = useState(false);
//   const draftOwner = user?._id || user?.id || user?.email || "current";
//   const draftKey = `ljka_claim_draft:${draftOwner}`;

//   const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

//   const load = () => {
//     fetch(`${backendUrl}/api/user/claims`, { headers })
//       .then((response) => (response.ok ? response.json() : Promise.reject()))
//       .then((data) => setClaims(data.claims || []))
//       .catch(() => toastError("Unable to load your previous claims."));
//   };

//   useEffect(() => {
//     load();
//   }, [backendUrl, token]);

//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem(draftKey);
//       if (saved) {
//         const draft = JSON.parse(saved);
//         setForm({ ...emptyForm, ...(draft.form || {}) });
//         setConfirmed(Boolean(draft.confirmed));
//       }
//     } catch (error) {
//       console.error("Failed to restore claim draft:", error);
//     } finally {
//       setDraftReady(true);
//     }
//   }, [draftKey]);

//   useEffect(() => {
//     if (!draftReady) return;
//     try {
//       const hasDraft = Object.values(form).some((value) => String(value).trim());
//       if (hasDraft) localStorage.setItem(draftKey, JSON.stringify({ form, confirmed }));
//       else localStorage.removeItem(draftKey);
//     } catch (error) {
//       console.error("Failed to save claim draft:", error);
//     }
//   }, [confirmed, draftKey, draftReady, form]);

//   const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

//   const submit = async (event) => {
//     event.preventDefault();

//     if (!form.dateOfDeath) {
//       toastError("Date of death is required.");
//       return;
//     }

//     if (new Date(`${form.dateOfDeath}T00:00:00`) > new Date()) {
//       toastError("Date of death cannot be in the future.");
//       return;
//     }

//     if (form.nomineeMobile && !/^[6-9]\d{9}$/.test(form.nomineeMobile)) {
//       toastError("Nominee mobile must be a valid 10-digit number.");
//       return;
//     }

//     if (form.contactMobile && !/^[6-9]\d{9}$/.test(form.contactMobile)) {
//       toastError("Your contact mobile must be a valid 10-digit number.");
//       return;
//     }

//     if (!confirmed) {
//       toastError("Please confirm the claim details before submitting.");
//       return;
//     }
//     setSaving(true);
//     try {
//       const response = await fetch(`${backendUrl}/api/user/claims`, {
//         method: "POST",
//         headers,
//         body: JSON.stringify({ ...form, confirmed: true }),
//       });
//       const data = await response.json().catch(() => ({}));
//       if (!response.ok) throw new Error(data.message || "Unable to submit claim.");
//       localStorage.removeItem(draftKey);
//       setForm(emptyForm);
//       setConfirmed(false);
//       toastSuccess("Claim is submitted successfully. Waiting for approval.");
//       load();
//     } catch (error) {
//       toastError(error.message || "Unable to submit claim.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-[var(--ljka-bg)]">
//       <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
//         <div className="rounded-3xl border border-[var(--ljka-border-light)] bg-white p-6 shadow-[var(--ljka-shadow-sm)] sm:p-8">
//           <div className="flex gap-4">
//             <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--ljka-primary-bg)] text-2xl text-[var(--ljka-primary)]">
//               <FaClipboardCheck />
//             </span>
//             <div>
//               <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--ljka-gold-dark)]">Raise Claim</p>
//               <h1 className="mt-1 text-2xl font-bold text-[var(--ljka-primary)]">Submit a death assistance claim</h1>
//               <p className="mt-2 text-sm text-[var(--ljka-muted)]">If a member has passed away, provide the required details. Superadmin will review the claim before any assistance is processed.</p>
//             </div>
//           </div>

//           <form noValidate onSubmit={submit} className="mt-8 grid gap-4 sm:grid-cols-2">
//             <label className="text-sm font-semibold">Date of death<input type="date" max={new Date().toISOString().slice(0, 10)} value={form.dateOfDeath} onChange={(event) => set("dateOfDeath", event.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label>
//             <label className="text-sm font-semibold">Cause of death<input value={form.causeOfDeath} onChange={(event) => set("causeOfDeath", event.target.value.toUpperCase())} className="mt-2 w-full rounded-lg border p-3" /></label>
//             <label className="text-sm font-semibold">Place of death<input value={form.placeOfDeath} onChange={(event) => set("placeOfDeath", event.target.value.toUpperCase())} className="mt-2 w-full rounded-lg border p-3" /></label>
//             <label className="text-sm font-semibold">Nominee mobile<input inputMode="numeric" maxLength={10} value={form.nomineeMobile} onChange={(event) => set("nomineeMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className="mt-2 w-full rounded-lg border p-3" /></label>
//             <label className="text-sm font-semibold">Your contact mobile<input inputMode="numeric" maxLength={10} value={form.contactMobile} onChange={(event) => set("contactMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className="mt-2 w-full rounded-lg border p-3" /></label>
//             <label className="text-sm font-semibold sm:col-span-2">Current address<textarea value={form.address} onChange={(event) => set("address", event.target.value.toUpperCase())} className="mt-2 min-h-20 w-full rounded-lg border p-3" /></label>
//             <label className="flex items-start gap-3 rounded-xl border border-[var(--ljka-border-light)] bg-[var(--ljka-primary-bg)] p-4 text-sm font-medium sm:col-span-2"><input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} className="mt-1" />I confirm that I am submitting this claim from the affected member’s own LJKA account and that the information is correct.</label>
//             <button disabled={saving} className="rounded-lg bg-[var(--ljka-primary)] px-5 py-3 text-sm font-bold text-white sm:col-span-2 disabled:opacity-60">{saving ? "Submitting…" : "Submit claim"}</button>
//           </form>

//           <h2 className="mt-10 text-lg font-bold text-[var(--ljka-primary)]">Your submitted claims</h2>
//           <div className="mt-4 grid gap-3">
//             {claims.map((claim) => (
//               <article key={claim._id} className="rounded-2xl border border-[var(--ljka-border-light)] p-4">
//                 <div className="flex flex-wrap items-start justify-between gap-3">
//                   <div>
//                     <p className="text-xs font-bold uppercase text-[var(--ljka-gold-dark)]">{claim.claimId}</p>
//                     <p className="mt-1 text-sm text-[var(--ljka-muted)]">Submitted {new Date(claim.createdAt).toLocaleString("en-IN")}</p>
//                   </div>
//                   <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase">{claim.status.replace("_", " ")}</span>
//                 </div>
//                 {claim.adminNotes && <p className="mt-3 text-sm text-[var(--ljka-muted)]">Admin note: {claim.adminNotes}</p>}
//               </article>
//             ))}
//             {!claims.length && <p className="text-sm text-[var(--ljka-muted)]">No claims submitted yet.</p>}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default RaiseClaim;