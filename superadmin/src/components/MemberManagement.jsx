import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Plus, RefreshCw, X } from "lucide-react";
import { toast } from "react-toastify";
import locationData from "@indiaLocations";
import { adminApi } from "../services/adminApi.js";
import { dateInputValue } from "../utils/dates.js";
import { upper } from "../utils/displayText.js";

const emptyForm = {
  fullName: "",
  email: "",
  mobile: "",
  password: "",
  fatherHusbandName: "",
  aadhaar: "",
  dob: "",
  gender: "",
  state: "",
  district: "",
  tehsil: "",
  townVillage: "",
  addressLine: "",
  pincode: "",
  employmentStatus: "",
  occupation: "",
  referralCode: "",
  nomineeName: "",
  nomineeMobile: "",
  nomineeAadhaar: "",
  nomineeRelationship: "",
  accountStatus: "active",
};

const pad = (value) => String(value).padStart(2, "0");
const dobBounds = () => {
  const today = new Date();
  const asInput = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return {
    min: asInput(new Date(today.getFullYear() - 56, today.getMonth(), today.getDate() + 1)),
    max: asInput(new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())),
  };
};
const ageFromDob = (value) => {
  if (!value) return null;
  const dob = new Date(`${value}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  if (today.getMonth() < dob.getMonth() || (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())) age -= 1;
  return age;
};

const statusClass = (value) =>
({
  active: "bg-emerald-100 text-emerald-800",
  paid: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-800",
  disabled: "bg-slate-200 text-slate-700",
  rejected: "bg-rose-100 text-rose-800",
  deceased: "bg-slate-200 text-slate-700",
  completed: "bg-emerald-100 text-emerald-800",
}[String(value).toLowerCase()] || "bg-slate-100 text-slate-700");

const Badge = ({ value }) => (
  <span className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase ${statusClass(value)}`}>{value}</span>
);

export default function MemberManagement({ token, canCreate, canUpdate, canExport }) {
  const [members, setMembers] = useState([]);

  // Search input currently being typed
  const [search, setSearch] = useState("");

  // Filters currently selected in dropdowns
  const [filters, setFilters] = useState({
    kyc: "",
    payment: "",
    account: "",
    sort: "kyc_completed_first",
  });

  // Filters actually applied after clicking Search
  const [appliedSearch, setAppliedSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    kyc: "",
    payment: "",
    account: "",
    sort: "kyc_completed_first",
  });

  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, totalPages: 1 });
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMember, setIsLoadingMember] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [originalDob, setOriginalDob] = useState("");
  const [selectedMember, setSelectedMember] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showExportConfirm, setShowExportConfirm] = useState(false);
  const [exportPassword, setExportPassword] = useState("");

  const set = (key, value) => setForm((current) => {
    if (key === "dob" && value) {
      // Browser date fields can emit a partially typed year. Keep it in the
      // input until complete, then apply the age-range rule.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return { ...current, [key]: value };
      const age = ageFromDob(value);
      const keepsGrandfatheredDob = Boolean(editingId && ageFromDob(originalDob) > 55 && value === originalDob);
      if (age === null || age < 18 || (age > 55 && !keepsGrandfatheredDob)) {
        toast.error("Please select a date of birth for an age between 18 and 55 years");
        return current;
      }
    }
    if (key === "state") return { ...current, state: value, district: "", tehsil: "" };
    if (key === "district") return { ...current, district: value, tehsil: "" };
    return { ...current, [key]: value };
  });

  const stateOptions = useMemo(
    () => [...(locationData.states || [])].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );
  const selectedState = stateOptions.find((item) => String(item.code) === String(form.state));
  const districtOptions = [...(selectedState?.districts || [])].sort((a, b) => a.name.localeCompare(b.name));
  const selectedDistrict = districtOptions.find((item) => String(item.code) === String(form.district));
  const tehsilOptions = [...(selectedDistrict?.tehsils || [])].sort((a, b) => a.name.localeCompare(b.name));

  const load = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await adminApi(token).get("/members", {
        params: {
          search: appliedSearch,
          ...appliedFilters,
          page,
          limit: 50,
        },
      });

      setMembers(response.data.members || []);

      setPagination(
        response.data.pagination || {
          page: 1,
          limit: 50,
          total: 0,
          totalPages: 1,
        }
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not load members"
      );
    } finally {
      setIsLoading(false);
    }
  }, [token, appliedSearch, appliedFilters, page]);

  useEffect(() => {
    const timer = setTimeout(load, 250);

    return () => clearTimeout(timer);
  }, [load, reloadKey]);

  const updateFilter = (key, value) => {
    const updatedFilters = {
      ...filters,
      [key]: value,
    };

    setFilters(updatedFilters);
    setAppliedFilters(updatedFilters);
    setPage(1);
  };

  const applySearch = () => {
    setAppliedSearch(search.trim());
    setAppliedFilters({ ...filters });
    setPage(1);
    setReloadKey((current) => current + 1);
  };

  const clearFilters = () => {
    const defaultFilters = {
      kyc: "",
      payment: "",
      account: "",
      sort: "kyc_completed_first",
    };

    setSearch("");
    setFilters(defaultFilters);

    setAppliedSearch("");
    setAppliedFilters(defaultFilters);

    setPage(1);
    setReloadKey((current) => current + 1);
  };

  const close = () => {
    setIsDialogOpen(false);
    setEditingId(null);
    setOriginalDob("");
    setForm(emptyForm);
  };

  const openCreate = () => {
    setEditingId(null);
    setOriginalDob("");
    setForm(emptyForm);
    setIsDialogOpen(true);
  };

  const loadMember = async (id) => {
    setIsLoadingMember(true);
    try {
      const response = await adminApi(token).get(`/members/${id}`);
      return response.data.member;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load member details");
      return null;
    } finally {
      setIsLoadingMember(false);
    }
  };

  const openEdit = async (summary) => {
    const member = await loadMember(summary._id);
    if (!member) return;
    setEditingId(member._id);
    setOriginalDob(dateInputValue(member.dob));
    setForm({
      ...emptyForm,
      fullName: member.fullName || "",
      email: member.email || "",
      mobile: member.mobile || "",
      fatherHusbandName: member.fatherHusbandName || "",
      aadhaar: member.aadhaar || "",
      dob: dateInputValue(member.dob),
      gender: member.gender || "",
      state: member.address?.stateCode ? String(member.address.stateCode) : "",
      district: member.address?.districtCode ? String(member.address.districtCode) : "",
      tehsil: member.address?.tehsilCode ? String(member.address.tehsilCode) : "",
      townVillage: member.address?.townVillage || "",
      addressLine: member.address?.address || "",
      pincode: member.address?.pincode || "",
      employmentStatus: member.employmentStatus || "",
      occupation: member.occupation || "",
      referralCode: member.referralCode || "",
      nomineeName: member.nominee?.name || "",
      nomineeMobile: member.nominee?.mobile || "",
      nomineeAadhaar: member.nominee?.aadhaar || "",
      nomineeRelationship: member.nominee?.relationship || "",
      accountStatus: member.accountStatus || "active",
    });
    setIsDialogOpen(true);
  };

  const openView = async (summary) => {
    const member = await loadMember(summary._id);
    if (member) setSelectedMember(member);
  };

  const exportMembers = async (event) => {
    event.preventDefault();
    setIsExporting(true);
    try {
      const response = await adminApi(token).post(
        "/members/export",
        {
          password: exportPassword,
          filters: {
            search: appliedSearch,
            ...appliedFilters,
          },
        },
        { responseType: "blob" }
      );
      const url = URL.createObjectURL(new Blob([response.data], { type: response.headers["content-type"] }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `LJKA-Members-${new Date().toISOString().slice(0, 10)}.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      toast.success("Member Excel export downloaded");
      setShowExportConfirm(false);
      setExportPassword("");
    } catch (error) {
      if (error.response?.data instanceof Blob) {
        const detail = await error.response.data.text();
        try { toast.error(JSON.parse(detail).message || "Unable to export members"); } catch { toast.error("Unable to export members"); }
      } else toast.error(error.response?.data?.message || "Unable to export members");
    } finally {
      setIsExporting(false);
    }
  };

  const payload = () => {
    const state = stateOptions.find((item) => String(item.code) === String(form.state));
    const district = districtOptions.find((item) => String(item.code) === String(form.district));
    const tehsil = tehsilOptions.find((item) => String(item.code) === String(form.tehsil));
    return {
      fullName: form.fullName.trim().toUpperCase(),
      email: form.email.trim(),
      mobile: form.mobile,
      password: form.password,
      fatherHusbandName: form.fatherHusbandName.trim().toUpperCase(),
      aadhaar: form.aadhaar,
      dob: form.dob,
      gender: form.gender,
      address: {
        stateCode: Number(form.state),
        stateName: state?.name || "",
        districtCode: Number(form.district),
        districtName: district?.name || "",
        tehsilCode: Number(form.tehsil),
        tehsilName: tehsil?.name || "",
        townVillage: form.townVillage.trim().toUpperCase(),
        address: form.addressLine.trim().toUpperCase(),
        pincode: form.pincode,
      },
      employmentStatus: form.employmentStatus,
      occupation: form.occupation.trim().toUpperCase(),
      referralCode: form.referralCode.trim().toUpperCase(),
      nominee: {
        name: form.nomineeName.trim().toUpperCase(),
        mobile: form.nomineeMobile,
        aadhaar: form.nomineeAadhaar,
        relationship: form.nomineeRelationship.trim(),
      },
      accountStatus: form.accountStatus,
    };
  };

  const save = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      const body = payload();
      if (editingId) {
        const { email, password, ...rest } = body;
        if (!rest.aadhaar) delete rest.aadhaar;
        if (!rest.referralCode) delete rest.referralCode;
        await adminApi(token).patch(`/members/${editingId}`, rest);
        toast.success("Member updated");
      } else {
        await adminApi(token).post("/members", body);
        toast.success("Member created");
      }
      close();
      await load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save member");
    } finally {
      setIsSaving(false);
    }
  };

  const field = (label, input) => (
    <label className="text-sm font-medium">
      {label}
      {input}
    </label>
  );

  const loadingLabel = members.length ? "Updating list…" : "Loading members…";
  const dobLimit = useMemo(dobBounds, []);
  const keepsGrandfatheredDob = Boolean(editingId && ageFromDob(originalDob) > 55 && form.dob === originalDob);

  return <>
    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-bold text-[#5a0615]">Members</h2>
        <p className="mt-1 text-sm text-slate-500">{pagination.total.toLocaleString("en-IN")} members. KYC-complete members are shown first by default.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {canCreate && <button onClick={openCreate} className="inline-flex items-center gap-2 rounded-lg bg-[#78081c] px-3 py-2 text-sm font-semibold text-white"><Plus size={15} />Create member</button>}
        {canExport && <button onClick={() => setShowExportConfirm(true)} disabled={isExporting} className="inline-flex items-center gap-2 rounded-lg border border-[#c8a24a] bg-[#fdf8e9] px-3 py-2 text-sm font-semibold text-[#78081c] transition hover:bg-[#f5ebcf] disabled:cursor-wait disabled:opacity-60"><Download size={15} />Download Excel</button>}
        <button
          onClick={() => setReloadKey((current) => current + 1)} disabled={isLoading} aria-live="polite" className={`inline-flex min-w-[112px] items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-all ${isLoading ? "cursor-wait border-[#78081c]/30 bg-[#78081c]/5 text-[#78081c] shadow-sm" : "bg-white hover:border-[#78081c]/40 hover:bg-[#78081c]/5 hover:text-[#78081c]"}`}><span className={`grid h-5 w-5 place-items-center rounded-full ${isLoading ? "bg-[#78081c] text-white" : "bg-slate-100 text-slate-600"}`}><RefreshCw size={13} className={isLoading ? "animate-spin" : ""} /></span>{isLoading ? "Refreshing" : "Refresh"}</button>
      </div>
    </div>
    <div className="mb-4 grid gap-3 lg:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))]">

      {/* Search */}
      <input
        className="w-full rounded-lg border bg-white p-3"
        placeholder="Search name, email, member ID or mobile"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            applySearch();
          }
        }}
      />

      {/* KYC Filter */}
      <select
        value={filters.kyc}
        onChange={(event) => updateFilter("kyc", event.target.value)}
        className="rounded-lg border bg-white p-3 text-sm"
      >
        <option value="">All KYC statuses</option>
        <option value="completed">KYC completed</option>
        <option value="pending">KYC incomplete</option>
      </select>

      {/* Payment Filter */}
      <select
        value={filters.payment}
        onChange={(event) => updateFilter("payment", event.target.value)}
        className="rounded-lg border bg-white p-3 text-sm"
      >
        <option value="">All payment statuses</option>
        <option value="paid">Payment verified</option>
        <option value="pending">Payment pending</option>
        <option value="failed">Payment failed</option>
      </select>

      {/* Account Filter */}
      <select
        value={filters.account}
        onChange={(event) => updateFilter("account", event.target.value)}
        className="rounded-lg border bg-white p-3 text-sm"
      >
        <option value="">All account statuses</option>
        <option value="active">Active</option>
        <option value="disabled">Disabled</option>
        <option value="deceased">Deceased</option>
      </select>

      {/* Sorting */}
      <select
        value={filters.sort}
        onChange={(event) => updateFilter("sort", event.target.value)}
        className="rounded-lg border bg-white p-3 text-sm"
      >
        <option value="kyc_completed_first">KYC completed first</option>
        <option value="kyc_pending_first">KYC incomplete first</option>
        <option value="member_id_asc">Member ID: 1 to latest</option>
        <option value="member_id_desc">Member ID: latest to 1</option>
        <option value="newest">Registration: newest first</option>
        <option value="oldest">Registration: oldest first</option>
      </select>

    </div>

    {/* Search and Clear Buttons */}
    <div className="mb-4 flex flex-wrap items-center gap-3">

      <button
        type="button"
        onClick={applySearch}
        disabled={isLoading}
        className="inline-flex items-center gap-2 rounded-lg bg-[#78081c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5a0615] disabled:cursor-wait disabled:opacity-60"
      >
        <RefreshCw size={15} />
        Search
      </button>

      {(search || filters.kyc || filters.payment ||
        filters.account || filters.sort !== "kyc_completed_first" ||
        appliedSearch || appliedFilters.kyc || appliedFilters.payment ||
        appliedFilters.account ||
        appliedFilters.sort !== "kyc_completed_first") && (

          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-semibold text-[#78081c] underline underline-offset-2"
          >
            Clear search and filters
          </button>
        )}

    </div>

    <div className="relative overflow-hidden rounded-xl border bg-white" aria-busy={isLoading} aria-live="polite">
      {isLoading && <div className="absolute inset-x-0 top-0 z-20 h-1 overflow-hidden bg-[#78081c]/10"><div className="h-full w-1/3 animate-[pulse_1s_ease-in-out_infinite] rounded-full bg-[#78081c]" /></div>}
      {isLoading && <div className="absolute inset-x-0 top-1 z-10 flex items-center justify-center gap-2 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#78081c]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#78081c]" />{loadingLabel}</div>}
      <div className={`overflow-x-auto transition-opacity duration-200 ${isLoading && members.length ? "opacity-55" : ""}`}>
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>{["Member", "Member ID", "Mobile", "KYC", "Payment", "Registered", "Actions"].map((label) => <th key={label} className="p-4 font-medium">{label}</th>)}</tr></thead>
          <tbody>
            {members.map((member) => (
              <tr key={member._id} className="border-t">
                <td className="p-4"><b>{upper(member.fullName)}</b><br /><span className="text-slate-500">{member.email}</span></td>
                <td className="p-4">{member.memberId || "—"}</td>
                <td className="p-4">{member.mobile || "—"}</td>
                <td className="p-4"><Badge value={member.kycCompleted ? "completed" : "pending"} /></td>
                <td className="p-4"><Badge value={member.membershipPaymentStatus || "pending"} /></td>
                <td className="p-4 text-slate-500">{new Date(member.createdAt).toLocaleDateString("en-IN")}</td>
                <td className="p-4"><div className="flex gap-3"><button disabled={isLoadingMember} onClick={() => openView(member)} className="font-semibold text-[#78081c] disabled:opacity-50">View</button>{canUpdate && <button disabled={isLoadingMember} onClick={() => openEdit(member)} className="font-semibold text-slate-700 disabled:opacity-50">Edit</button>}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!isLoading && !members.length && <p className="p-6 text-slate-500">No matching members.</p>}
        {isLoading && !members.length && <div className="space-y-3 p-4" aria-label="Loading members"><div className="h-12 animate-pulse rounded-lg bg-slate-100" /><div className="h-12 animate-pulse rounded-lg bg-slate-100" /><div className="h-12 animate-pulse rounded-lg bg-slate-100" /><div className="h-12 animate-pulse rounded-lg bg-slate-100" /></div>}
      </div>
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
      <span>{pagination.total ? `Showing ${(pagination.page - 1) * pagination.limit + 1}–${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total.toLocaleString("en-IN")}` : "No members found"}</span>
      <div className="flex items-center gap-2"><button disabled={isLoading || pagination.page <= 1} onClick={() => setPage((current) => current - 1)} className="rounded-lg border px-3 py-2 font-semibold disabled:opacity-40">Previous</button><span>Page {pagination.page} of {pagination.totalPages}</span><button disabled={isLoading || pagination.page >= pagination.totalPages} onClick={() => setPage((current) => current + 1)} className="rounded-lg border px-3 py-2 font-semibold disabled:opacity-40">Next</button></div>
    </div>
    {isLoadingMember && <p className="mt-3 text-sm font-medium text-[#78081c]">Loading member details…</p>}

    {showExportConfirm && <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/45 p-4" role="dialog" aria-modal="true"><form onSubmit={exportMembers} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wide text-[#a9822c]">Protected export</p><h3 className="mt-1 text-xl font-bold text-[#5a0615]">Confirm member data download</h3></div><button type="button" onClick={() => { setShowExportConfirm(false); setExportPassword(""); }} className="rounded-lg border p-2"><X size={16} /></button></div><p className="mt-3 text-sm leading-6 text-slate-600">This Excel file will include only the members matching the current search and filters. Enter your login password to continue.</p><label className="mt-5 block text-sm font-semibold">Your password<input required autoFocus type="password" value={exportPassword} onChange={(event) => setExportPassword(event.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => { setShowExportConfirm(false); setExportPassword(""); }} className="rounded-lg border px-4 py-2.5 text-sm font-semibold">Cancel</button><button disabled={isExporting} className="inline-flex items-center gap-2 rounded-lg bg-[#78081c] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"><Download size={15} />{isExporting ? "Preparing…" : "Download Excel"}</button></div></form></div>}

    {isDialogOpen && (
      <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4">
        <form onSubmit={save} className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-[#5a0615]">{editingId ? "Edit member" : "Create member"}</h3>
              <p className="mt-1 text-sm text-slate-500">{editingId ? "Email cannot be changed. Aadhaar is visible to Super Admin only." : "Fill every KYC field so the member can be created as a completed member."}</p>
            </div>
            <button type="button" onClick={close} className="rounded-lg border px-3 py-1.5 text-sm"><X size={16} /></button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {field("Full name", <input required value={form.fullName} onChange={(event) => set("fullName", event.target.value.toUpperCase())} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Mobile", <input required inputMode="numeric" maxLength={10} value={form.mobile} onChange={(event) => set("mobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className="mt-1 w-full rounded-lg border p-3" />)}
            {!editingId && field("Email", <input required type="email" value={form.email} onChange={(event) => set("email", event.target.value)} className="mt-1 w-full rounded-lg border p-3" />)}
            {!editingId && field("Temporary password", <input required minLength={6} type="password" value={form.password} onChange={(event) => set("password", event.target.value)} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Father / Husband name", <input required value={form.fatherHusbandName} onChange={(event) => set("fatherHusbandName", event.target.value.toUpperCase())} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Aadhaar", <input required={!editingId} inputMode="numeric" maxLength={12} value={form.aadhaar} onChange={(event) => set("aadhaar", event.target.value.replace(/\D/g, "").slice(0, 12))} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Date of birth", <span><input required type="date" min={keepsGrandfatheredDob ? undefined : dobLimit.min} max={dobLimit.max} value={form.dob} onChange={(event) => set("dob", event.target.value)} className="mt-1 w-full rounded-lg border p-3" /><small className="mt-1 block text-slate-500">New or changed DOB must be for age 18–55.</small></span>)}
            {field("Gender", <select required value={form.gender} onChange={(event) => set("gender", event.target.value)} className="mt-1 w-full rounded-lg border p-3"><option value="">Select gender</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select>)}
            {field("State", <select required value={form.state} onChange={(event) => set("state", event.target.value)} className="mt-1 w-full rounded-lg border p-3"><option value="">Select state</option>{stateOptions.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select>)}
            {field("District", <select required disabled={!form.state} value={form.district} onChange={(event) => set("district", event.target.value)} className="mt-1 w-full rounded-lg border p-3"><option value="">Select district</option>{districtOptions.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select>)}
            {field("Tehsil", <select required disabled={!form.district} value={form.tehsil} onChange={(event) => set("tehsil", event.target.value)} className="mt-1 w-full rounded-lg border p-3"><option value="">Select tehsil</option>{tehsilOptions.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select>)}
            {field("Town / village / city", <input required value={form.townVillage} onChange={(event) => set("townVillage", event.target.value.toUpperCase())} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Address", <textarea required value={form.addressLine} onChange={(event) => set("addressLine", event.target.value.toUpperCase())} className="mt-1 min-h-20 w-full rounded-lg border p-3" />)}
            {field("Pincode", <input required inputMode="numeric" maxLength={6} value={form.pincode} onChange={(event) => set("pincode", event.target.value.replace(/\D/g, "").slice(0, 6))} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Employment status", <select required value={form.employmentStatus} onChange={(event) => set("employmentStatus", event.target.value)} className="mt-1 w-full rounded-lg border p-3"><option value="">Select status</option><option value="government">Government</option><option value="private">Private</option><option value="business">Business</option><option value="others">Others</option></select>)}
            {field("Occupation", <input required value={form.occupation} onChange={(event) => set("occupation", event.target.value.toUpperCase())} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Referral code", <input required={!editingId} value={form.referralCode} onChange={(event) => set("referralCode", event.target.value.toUpperCase())} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Nominee name", <input required value={form.nomineeName} onChange={(event) => set("nomineeName", event.target.value.toUpperCase())} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Nominee mobile", <input required inputMode="numeric" maxLength={10} value={form.nomineeMobile} onChange={(event) => set("nomineeMobile", event.target.value.replace(/\D/g, "").slice(0, 10))} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Nominee Aadhaar (Optional)", <input inputMode="numeric" maxLength={12} value={form.nomineeAadhaar} onChange={(event) => set("nomineeAadhaar", event.target.value.replace(/\D/g, "").slice(0, 12))} className="mt-1 w-full rounded-lg border p-3" />)}
            {field("Nominee relationship", <input required value={form.nomineeRelationship} onChange={(event) => set("nomineeRelationship", event.target.value)} className="mt-1 w-full rounded-lg border p-3" />)}
            {editingId && field("Account status", <select value={form.accountStatus} onChange={(event) => set("accountStatus", event.target.value)} className="mt-1 w-full rounded-lg border p-3"><option value="active">Active</option><option value="disabled">Disabled</option><option value="deceased">Deceased</option></select>)}
          </div>

          <div className="mt-6 flex gap-3">
            <button disabled={isSaving} className="rounded-lg bg-[#78081c] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{isSaving ? "Saving…" : editingId ? "Save changes" : "Create member"}</button>
            <button type="button" onClick={close} className="rounded-lg border px-4 py-2.5 text-sm font-semibold">Cancel</button>
          </div>
        </form>
      </div>
    )}

    {selectedMember && (
      <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4" role="dialog" aria-modal="true">
        <section className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
          <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wide text-[#78081c]">Member details</p><h3 className="mt-1 text-xl font-bold text-slate-800">{upper(selectedMember.fullName)}</h3></div><button onClick={() => setSelectedMember(null)} className="rounded-lg border px-3 py-1.5 text-sm font-semibold">Back</button></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Detail label="Member ID" value={selectedMember.memberId} /><Detail label="Account status" value={selectedMember.accountStatus} /><Detail label="Email" value={selectedMember.email} /><Detail label="Mobile" value={selectedMember.mobile} /><Detail label="Aadhaar" value={selectedMember.aadhaar} /><Detail label="KYC status" value={selectedMember.kycCompleted ? "Completed" : "Pending"} /><Detail label="Referral code" value={upper(selectedMember.referralCode)} /><Detail label="Father / Husband name" value={upper(selectedMember.fatherHusbandName)} /><Detail label="Date of birth" value={selectedMember.dob ? new Date(selectedMember.dob).toLocaleDateString("en-IN") : "—"} /><Detail label="Gender" value={selectedMember.gender} /><Detail label="Occupation" value={upper(selectedMember.occupation)} /><Detail label="Employment status" value={selectedMember.employmentStatus} /><Detail label="Registered" value={selectedMember.createdAt ? new Date(selectedMember.createdAt).toLocaleString("en-IN") : "—"} />
          </div>
          <section className="mt-6 rounded-xl bg-slate-50 p-4"><h4 className="font-bold text-[#5a0615]">Address</h4><p className="mt-2 text-sm leading-6">{upper([selectedMember.address?.address, selectedMember.address?.townVillage, selectedMember.address?.tehsilName, selectedMember.address?.districtName, selectedMember.address?.stateName, selectedMember.address?.pincode].filter(Boolean).join(", "))}</p></section>
          <section className="mt-4 rounded-xl bg-slate-50 p-4"><h4 className="font-bold text-[#5a0615]">Nominee</h4><p className="mt-2 text-sm leading-6">{upper(selectedMember.nominee?.name)} · {selectedMember.nominee?.relationship || "—"}<br />{selectedMember.nominee?.mobile || "—"}{selectedMember.nominee?.aadhaar ? ` · Aadhaar: ${selectedMember.nominee.aadhaar}` : ""}</p></section>
          <p className="mt-5 text-xs text-slate-500">Aadhaar details are visible only in the Super Admin portal.</p>
        </section>
      </div>
    )}
  </>;
}

function Detail({ label, value }) {
  return <div className="rounded-xl border p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 break-words font-semibold text-slate-800">{value || "—"}</p></div>;
}
