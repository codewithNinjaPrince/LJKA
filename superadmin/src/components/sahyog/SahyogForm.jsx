import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { adminApi } from "../../services/adminApi.js";
import { dateInputValue } from "../../utils/dates.js";
import { LoadingButton, PageHeading } from "./SahyogUi.jsx";
import { uploadToCloudinaryWithProgress } from "../../utils/cloudinaryUpload.js";

const blankForm = () => ({
  memberId: "",
  dateOfDeath: "",
  causeOfDeath: "",
  contactName: "",
  contactMobile: "",
  address: "",
  minimumDonationAmount: "",
  status: "active",
  paymentDetails: { bankName: "", accountHolderName: "", accountNumber: "", ifsc: "", branchName: "" },
  publicPayment: { upiId: "" },
  qrCode: null,
});

export default function SahyogForm({ token, root }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const [form, setForm] = useState(blankForm);
  const [members, setMembers] = useState([]);
  const [memberSearch, setMemberSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [qrFile, setQrFile] = useState(null);
  const [qrPreviewUrl, setQrPreviewUrl] = useState("");
  const [qrUploadProgress, setQrUploadProgress] = useState(0);
  const [draftReady, setDraftReady] = useState(false);
  const draftKey = `ljka_admin_sahyog_draft:${editing ? id : "new"}`;

  useEffect(() => {
    const load = async () => {
      try {
        if (editing) {
          const response = await adminApi(token).get(`/sahyog/${id}`);
          const item = response.data.sahyog;
          const serverForm = { ...blankForm(), ...item, memberId: item.memberId?._id || item.memberId, dateOfDeath: dateInputValue(item.dateOfDeath), paymentDetails: { ...blankForm().paymentDetails, ...item.paymentDetails }, publicPayment: { upiId: item.publicPayment?.upiId || "" }, qrCode: item.qrCode?.secureUrl ? item.qrCode : null };
          const saved = localStorage.getItem(draftKey);
          const draft = saved ? JSON.parse(saved) : null;
          setForm(draft?.form ? { ...serverForm, ...draft.form, paymentDetails: { ...serverForm.paymentDetails, ...draft.form.paymentDetails }, publicPayment: { ...serverForm.publicPayment, ...draft.form.publicPayment } } : serverForm);
        } else {
          const response = await adminApi(token).get("/sahyog/eligible-members");
          setMembers(response.data.members);
          const saved = localStorage.getItem(draftKey);
          const draft = saved ? JSON.parse(saved) : null;
          if (draft?.form) setForm({ ...blankForm(), ...draft.form, paymentDetails: { ...blankForm().paymentDetails, ...draft.form.paymentDetails }, publicPayment: { ...blankForm().publicPayment, ...draft.form.publicPayment } });
          if (draft?.memberSearch) setMemberSearch(draft.memberSearch);
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Could not load Sahyog form");
      } finally {
        setDraftReady(true);
        setIsLoading(false);
      }
    };
    load();
  }, [draftKey, editing, id, token]);

  useEffect(() => {
    if (!draftReady) return;
    try {
      const hasDraft = Object.entries(form).some(([key, value]) => key !== "status" && (typeof value === "object" ? Object.values(value).some(Boolean) : Boolean(value)));
      if (hasDraft) localStorage.setItem(draftKey, JSON.stringify({ form, memberSearch }));
      else localStorage.removeItem(draftKey);
    } catch (error) {
      console.error("Failed to save Sahyog form draft:", error);
    }
  }, [draftKey, draftReady, form, memberSearch]);

  const set = (key, value) => {
    const upperCaseFields = new Set(["causeOfDeath", "contactName", "address", "familyInfo", "description"]);
    setForm((current) => ({ ...current, [key]: upperCaseFields.has(key) ? value.toUpperCase() : value }));
  };
  const setPayment = (key, value) => setForm((current) => ({ ...current, paymentDetails: { ...current.paymentDetails, [key]: value.toUpperCase() } }));
  const selectQrFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const format = file.name.split(".").pop()?.toLowerCase().replace("jpeg", "jpg");
    if (!file.type.startsWith("image/") || !["jpg", "png", "webp"].includes(format)) { toast.error("QR image must be JPG, PNG or WEBP."); return; }
    if (file.size > 1024 * 1024) { toast.error("QR image must be 1 MB or smaller."); return; }
    setQrFile(file);
    setQrPreviewUrl(URL.createObjectURL(file));
  };
  const removeQr = () => { setQrFile(null); setQrPreviewUrl(""); setQrUploadProgress(0); setForm((current) => ({ ...current, qrCode: null })); };
  const filteredMembers = useMemo(() => {
    const query = memberSearch.trim().toLowerCase();
    if (!query) return members;
    return members.filter((member) => [member.fullName, member.memberId, member.mobile].some((value) => String(value || "").toLowerCase().includes(query)));
  }, [memberSearch, members]);

  const submit = async (event) => {
    event.preventDefault();
    const contactMobile = String(form.contactMobile || "").trim();
    if (!/^[6-9]\d{9}$/.test(contactMobile)) {
      toast.error("Contact mobile must be a valid 10-digit Indian mobile number.");
      return;
    }
    setIsSaving(true);
    try {
      let qrCode = form.qrCode || null;
      if (qrFile) {
        const format = qrFile.name.split(".").pop()?.toLowerCase().replace("jpeg", "jpg");
        const signature = await adminApi(token).post("/sahyog/qr/sign", { format });
        const uploaded = await uploadToCloudinaryWithProgress(signature.data.upload, qrFile, setQrUploadProgress);
        if (!uploaded.public_id) throw new Error("QR image upload failed.");
        qrCode = { publicId: uploaded.public_id, format, originalFilename: qrFile.name };
      }
      const payload = {
        memberId: typeof form.memberId === "object" ? form.memberId._id : form.memberId,
        dateOfDeath: form.dateOfDeath,
        causeOfDeath: form.causeOfDeath.trim(),
        contactName: form.contactName,
        contactMobile,
        address: form.address,
        familyInfo: form.familyInfo || "",
        description: form.description || "",
        minimumDonationAmount: form.minimumDonationAmount === "" ? "" : Number(form.minimumDonationAmount),
        status: form.status || "active",
        paymentDetails: form.paymentDetails,
        publicPayment: form.publicPayment,
        qrCode,
      };
      if (editing) await adminApi(token).patch(`/sahyog/${id}`, payload);
      else await adminApi(token).post("/sahyog", payload);
      localStorage.removeItem(draftKey);
      toast.success(editing ? "Sahyog case updated" : "Sahyog case created");
      navigate(`${root}/sahyog`);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Unable to save Sahyog case");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <p className="py-12 text-center text-slate-500">Loading Sahyog form…</p>;

  return <form onSubmit={submit} className="space-y-5"><PageHeading title={editing ? "Update Sahyog" : "Create Sahyog"} subtitle="Only active members with completed KYC and no existing Sahyog case can be selected." />
    <section className="rounded-xl border bg-white p-5"><h3 className="mb-4 font-bold text-[#5a0615]">Member and family contact</h3><div className="grid gap-4 sm:grid-cols-2">{!editing && <label className="text-sm font-medium sm:col-span-2">Search verified members<input value={memberSearch} onChange={(event) => setMemberSearch(event.target.value)} placeholder="Search by member name, member ID or mobile" className="mt-1 w-full rounded-lg border p-3" /></label>}<label className="text-sm font-medium sm:col-span-2">Verified member<select disabled={editing} required value={form.memberId} onChange={(event) => set("memberId", event.target.value)} className="mt-1 w-full rounded-lg border p-3 disabled:bg-slate-100"><option value="">Select a verified member</option>{editing ? <option value={form.memberId}>{form.memberId?.fullName || "Selected member"}</option> : filteredMembers.map((member) => <option key={member._id} value={member._id}>{member.fullName} · {member.memberId || member.mobile}</option>)}</select>{!editing && memberSearch && !filteredMembers.length && <span className="mt-1 block text-xs text-slate-500">No eligible verified members found.</span>}</label><label className="text-sm font-medium">Date of death<input required type="date" value={form.dateOfDeath} onChange={(event) => set("dateOfDeath", event.target.value)} className="mt-1 w-full rounded-lg border p-3" /></label><label className="text-sm font-medium">Status<select value={form.status} onChange={(event) => set("status", event.target.value)} className="mt-1 w-full rounded-lg border p-3">{["draft", "pending", "active", "closed"].map((value) => <option key={value} value={value}>{value}</option>)}</select></label><label className="text-sm font-medium sm:col-span-2">Death reason<textarea required value={form.causeOfDeath} onChange={(event) => set("causeOfDeath", event.target.value)} className="mt-1 min-h-20 w-full rounded-lg border p-3" /></label><label className="text-sm font-medium">Contact person<input required value={form.contactName} onChange={(event) => set("contactName", event.target.value)} className="mt-1 w-full rounded-lg border p-3" /></label><label className="text-sm font-medium">Contact mobile<input required type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} value={form.contactMobile} onChange={(event) => set("contactMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className="mt-1 w-full rounded-lg border p-3" /></label><label className="text-sm font-medium sm:col-span-2">Family address<textarea required value={form.address} onChange={(event) => set("address", event.target.value)} className="mt-1 min-h-24 w-full rounded-lg border p-3" /></label></div></section>
    <section className="rounded-xl border bg-white p-5"><h3 className="mb-1 font-bold text-[#5a0615]">Public donation and bank details</h3><p className="mb-4 text-sm text-slate-500">These details and the optional QR image are visible to members for this Sahyog case.</p><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-medium">Minimum donation<input min="1" type="number" value={form.minimumDonationAmount} onChange={(event) => set("minimumDonationAmount", event.target.value)} className="mt-1 w-full rounded-lg border p-3" /></label><label className="text-sm font-medium">Public UPI ID<input value={form.publicPayment.upiId} onChange={(event) => setForm((current) => ({ ...current, publicPayment: { upiId: event.target.value.toUpperCase() } }))} className="mt-1 w-full rounded-lg border p-3" /></label>{[["bankName", "Bank name"], ["accountHolderName", "Account holder name"], ["accountNumber", "Account number"], ["ifsc", "IFSC code"], ["branchName", "Branch name"]].map(([key, label]) => <label key={key} className="text-sm font-medium">{label}<input value={form.paymentDetails[key]} onChange={(event) => setPayment(key, event.target.value)} className="mt-1 w-full rounded-lg border p-3" /></label>)}</div><div className="mt-5 rounded-xl border border-dashed border-[#78081c]/30 bg-rose-50/40 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><h4 className="font-semibold text-[#5a0615]">Payment QR image <span className="font-normal text-slate-500">(Optional)</span></h4><p className="mt-1 text-xs text-slate-500">JPG, PNG or WEBP only, maximum 1 MB. It appears with payment details for members.</p></div>{(qrPreviewUrl || form.qrCode?.secureUrl) && <button type="button" onClick={removeQr} className="text-sm font-semibold text-rose-700">Remove QR</button>}</div>{(qrPreviewUrl || form.qrCode?.secureUrl) && <img src={qrPreviewUrl || form.qrCode.secureUrl} alt="QR preview" className="mt-4 h-40 w-40 rounded-lg border bg-white object-contain p-2" />}<label className="mt-4 inline-flex cursor-pointer items-center rounded-lg border bg-white px-4 py-2 text-sm font-semibold text-[#78081c] hover:bg-rose-50">{qrFile ? "Replace selected QR" : form.qrCode?.secureUrl ? "Replace QR image" : "Upload QR image"}<input type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" onChange={selectQrFile} className="sr-only" /></label>{isSaving && qrFile && <p className="mt-2 text-xs font-semibold text-[#78081c]">Uploading QR image: {qrUploadProgress}%</p>}</div></section>
    <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row"><button type="button" disabled={isSaving} onClick={() => navigate(`${root}/sahyog`)} className="rounded-lg border px-5 py-3 font-semibold disabled:opacity-60">Cancel</button><LoadingButton type="submit" loading={isSaving} className="rounded-lg bg-[#78081c] px-5 py-3 font-bold text-white">{editing ? "Save changes" : "Create Sahyog"}</LoadingButton></div>
  </form>;
}
