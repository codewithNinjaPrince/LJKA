import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { adminApi } from "../../services/adminApi.js";
import RefreshButton from "../RefreshButton.jsx";
import { LoadingButton, PageHeading, StatusBadge } from "./SahyogUi.jsx";

const money = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;
const can = (admin, action) =>
  admin.role === "superadmin" ||
  admin.permissions?.some(
    (item) => item.module === "sahyog-donations" && item.actions.includes(action)
  );

export default function SahyogDonations({ token, admin, root }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [caseItem, setCaseItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [changingId, setChangingId] = useState(null);
  const [proof, setProof] = useState(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const [donationsResponse, caseResponse] = await Promise.all([
        adminApi(token).get(`/sahyog/${id}/donations`),
        adminApi(token).get(`/sahyog/${id}`),
      ]);
      setDonations(donationsResponse.data.donations || []);
      setCaseItem(caseResponse.data.sahyog);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load donor details");
    } finally {
      setIsLoading(false);
    }
  }, [id, token]);

  useEffect(() => {
    load();
  }, [load]);

  const summary = useMemo(
    () =>
      donations
        .filter((item) => item.paymentStatus === "success")
        .reduce(
          (value, item) => ({
            amount: value.amount + Number(item.amount || 0),
            count: value.count + 1,
          }),
          { amount: 0, count: 0 }
        ),
    [donations]
  );

  const changeStatus = async (donationId, action) => {
    const isReject = action === "reject";
    if (!window.confirm(`${isReject ? "Reject" : "Verify"} this donation?`)) return;

    setChangingId(donationId);
    try {
      await adminApi(token).patch(
        `/sahyog/${id}/donations/${donationId}/${action}`
      );
      toast.success(isReject ? "Donation rejected" : "Donation verified");
      await load();
    } catch (error) {
      toast.error(error.response?.data?.message || `Could not ${action} donation`);
    } finally {
      setChangingId(null);
    }
  };

  return (
    <>
      <PageHeading
        title="Donors and donations"
        subtitle="Review the uploaded proof before accepting a donation."
        action={
          <div className="flex flex-wrap gap-2">
            <RefreshButton onRefresh={load} loading={isLoading} />
            <button
              onClick={() => navigate(`${root}/sahyog`)}
              className="rounded-lg border px-4 py-2 text-sm font-semibold"
            >
              Back to cases
            </button>
          </div>
        }
      />

      {isLoading ? (
        <p className="py-12 text-center text-slate-500">Loading donors…</p>
      ) : (
        <>
          <section className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border bg-white p-5">
              <p className="text-sm text-slate-500">Member</p>
              <p className="mt-1 font-bold text-[#5a0615]">
                {caseItem?.memberId?.fullName || "Member"}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {caseItem?.memberId?.memberId || "—"}
              </p>
            </div>
            <div className="rounded-xl border bg-emerald-50 p-5">
              <p className="text-sm text-emerald-800">Total donation</p>
              <p className="mt-1 text-2xl font-bold text-emerald-950">
                {money(summary.amount)}
              </p>
              <p className="mt-1 text-sm text-emerald-800">
                {summary.count} verified donor{summary.count === 1 ? "" : "s"}
              </p>
            </div>
            <div className="rounded-xl border bg-white p-5">
              <p className="text-sm text-slate-500">Case details</p>
              <p className="mt-1 font-semibold">
                Target: {caseItem?.targetAmount ? money(caseItem.targetAmount) : "Not set"}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Total submissions: {donations.length}
              </p>
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {donations.map((donation) => {
              const proofUrl =
                donation.paymentProofAsset?.previewUrl ||
                donation.paymentProofAsset?.secureUrl ||
                donation.paymentProof;
              const pdf = donation.paymentProofAsset?.resourceType === "raw";

              return (
                <article
                  key={donation._id}
                  className="rounded-xl border bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-[#5a0615]">
                        {donation.isAnonymous
                          ? "Anonymous"
                          : donation.donorId?.fullName ||
                            donation.donorName ||
                            "—"}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {donation.donorId?.memberId ||
                          donation.donorMobile ||
                          "Guest donor"}
                      </p>
                    </div>
                    <StatusBadge value={donation.paymentStatus} />
                  </div>

                  <p className="mt-4 text-xl font-bold">{money(donation.amount)}</p>
                  <p className="mt-2 text-sm text-slate-500">
                    {donation.paymentMethod || "Payment method unavailable"} ·{" "}
                    {donation.transactionId || "No transaction ID"}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Submitted {new Date(donation.createdAt).toLocaleString("en-IN")}
                  </p>

                  {proofUrl ? (
                    <button
                      type="button"
                      onClick={() =>
                        setProof({
                          url: proofUrl,
                          pdf,
                          name:
                            donation.paymentProofAsset?.originalFilename ||
                            "Payment proof",
                        })
                      }
                      className="mt-4 block w-full overflow-hidden rounded-lg border bg-slate-50 text-left hover:border-[#78081c]"
                    >
                      {pdf ? (
                        <span className="block p-5 text-sm font-bold text-[#78081c]">
                          Open uploaded PDF proof
                        </span>
                      ) : (
                        <>
                          <img
                            src={proofUrl}
                            alt="Uploaded payment proof"
                            className="h-40 w-full object-contain"
                          />
                          <span className="block border-t bg-white p-2 text-center text-xs font-bold text-[#78081c]">
                            Click for enhanced view
                          </span>
                        </>
                      )}
                    </button>
                  ) : (
                    <p className="mt-4 text-xs text-amber-700">
                      No proof is available for this legacy record.
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-3">
                    {can(admin, "verify") &&
                      donation.paymentStatus === "pending" && (
                        <LoadingButton
                          loading={changingId === donation._id}
                          onClick={() => changeStatus(donation._id, "verify")}
                          className="font-semibold text-[#78081c]"
                        >
                          Verify donation
                        </LoadingButton>
                      )}
                    {can(admin, "reject") &&
                      donation.paymentStatus === "pending" && (
                        <LoadingButton
                          loading={changingId === donation._id}
                          onClick={() => changeStatus(donation._id, "reject")}
                          className="font-semibold text-rose-700"
                        >
                          Reject donation
                        </LoadingButton>
                      )}
                  </div>
                </article>
              );
            })}
          </div>

          {!donations.length && (
            <p className="rounded-xl border bg-white p-8 text-center text-slate-500">
              No donations recorded.
            </p>
          )}
        </>
      )}

      {proof && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4"
          onClick={() => setProof(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-xl bg-white p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex justify-between gap-3">
              <strong>{proof.name}</strong>
              <button
                type="button"
                onClick={() => setProof(null)}
                className="rounded border px-3 py-1"
              >
                Close
              </button>
            </div>
            {proof.pdf ? (
              <iframe
                title="Payment proof PDF"
                src={proof.url}
                className="h-[75vh] w-full"
              />
            ) : (
              <img
                src={proof.url}
                alt="Enhanced payment proof"
                className="max-h-[75vh] w-full object-contain"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
