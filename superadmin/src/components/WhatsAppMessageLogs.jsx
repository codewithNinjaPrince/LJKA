import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { adminApi } from "../services/adminApi";
import { useAdminPortalRefresh } from "../utils/useAdminPortalRefresh.js";

// ======================================================
// STATUS STYLES
// ======================================================

const statusStyle = {
  requested: "bg-amber-100 text-amber-800",
  accepted: "bg-emerald-100 text-emerald-800",
  failed: "bg-rose-100 text-rose-800",
  rejected: "bg-slate-200 text-slate-700",
};

// ======================================================
// TEMPLATE LABELS
// ======================================================

const templateLabel = (template) => {
  if (template === "ljka_kyc_completion_payment_pending") {
    return "KYC completion";
  }

  return "Payment completion";
};

// ======================================================
// TABLE HEADERS
// ======================================================

const columns = [
  "Status",
  "Recipient",
  "Member",
  "Date & time",
  "Template",
  "Details",
  "Actions",
  "Meta message ID",
];

// ======================================================
// WHATSAPP MESSAGE LOGS
// ======================================================

export default function WhatsAppMessageLogs({ token }) {
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");

  // ====================================================
  // LOAD MESSAGE LOGS
  // ====================================================

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const { data } = await adminApi(token).get(
        "/whatsapp-message-logs",
        {
          params: {
            status,
            limit: 200,
          },
        }
      );

      setLogs(data.logs || []);
    } catch {
      toast.error("Unable to load WhatsApp message logs");
    } finally {
      setLoading(false);
    }
  }, [token, status]);

  useEffect(() => {
    load();
  }, [load]);
  useAdminPortalRefresh(load);

  // ====================================================
  // RETRY OR REJECT MESSAGE
  // ====================================================

  const act = async (id, action) => {
    setBusy(id + action);

    try {
      const { data } = await adminApi(token).patch(
        `/whatsapp-message-logs/${id}/${action}`
      );

      toast.success(data.message || "Message updated");

      await load();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update message"
      );
    } finally {
      setBusy("");
    }
  };

  // ====================================================
  // RETRY ALL FAILED MESSAGES
  // ====================================================

  const retryAll = async () => {
    setBusy("all");

    try {
      const { data } = await adminApi(token).post(
        "/whatsapp-message-logs/retry-failed"
      );

      toast.success(
        `${data.accepted} resent, ${data.failed} still failed`
      );

      await load();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to resend failed messages"
      );
    } finally {
      setBusy("");
    }
  };

  // ====================================================
  // MESSAGE DETAILS
  // ====================================================

  const getMessageDetails = (log) => {
    switch (log.status) {
      case "accepted":
        return "Successfully accepted by WhatsApp.";

      case "failed":
        return log.error || "Send failed";

      case "rejected":
        return "Permanently rejected.";

      case "requested":
        return "Request received; waiting for result.";

      default:
        return "Unknown status.";
    }
  };

  // ====================================================
  // MESSAGE DETAIL COLORS
  // ====================================================

  const getDetailStyle = (messageStatus) => {
    switch (messageStatus) {
      case "accepted":
        return "text-emerald-700";

      case "failed":
        return "text-rose-700";

      case "rejected":
        return "text-slate-600";

      default:
        return "text-amber-700";
    }
  };

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <section className="w-full">

      {/* PAGE HEADER */}

      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#5a0615]">
            WhatsApp Message Logs
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Delivery records and retry controls.
            Recipient numbers are visible only to Super Admin.
          </p>
        </div>

        {/* FILTER AND CONTROL BUTTONS */}

        <div className="flex flex-wrap items-center gap-2">

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#78081c]"
          >
            <option value="">All statuses</option>
            <option value="requested">Requested</option>
            <option value="accepted">Accepted</option>
            <option value="failed">Failed</option>
            <option value="rejected">Rejected</option>
          </select>

          <button
            type="button"
            onClick={retryAll}
            disabled={Boolean(busy)}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
          >
            {busy === "all" ? "Sending…" : "Send all failed"}
          </button>

          <button
            type="button"
            onClick={load}
            disabled={loading || Boolean(busy)}
            className="rounded-lg bg-[#78081c] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#5a0615] disabled:opacity-50"
          >
            Refresh
          </button>

        </div>
      </div>

      {/* MESSAGE LOGS TABLE */}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">

        {loading ? (
          <p className="p-6 text-sm text-slate-500">
            Loading message logs…
          </p>
        ) : logs.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">
            No WhatsApp messages match this filter.
          </p>
        ) : (
          <table className="min-w-full text-left text-sm">

            {/* TABLE HEADER */}

            <thead className="bg-slate-50 text-slate-600">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    className="whitespace-nowrap px-4 py-4 font-semibold"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            {/* TABLE BODY */}

            <tbody>
              {logs.map((log) => {
                const working =
                  busy === "all" ||
                  busy.startsWith(log._id);

                return (
                  <tr
                    key={log._id}
                    className="border-t border-slate-200 align-top transition hover:bg-slate-50"
                  >

                    {/* 1. STATUS */}

                    <td className="whitespace-nowrap px-4 py-4">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase ${
                          statusStyle[log.status] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>

                    {/* 2. RECIPIENT */}

                    <td className="whitespace-nowrap px-4 py-4 font-medium text-slate-800">
                      {log.recipientNumber ||
                        log.recipientMasked ||
                        "—"}
                    </td>

                    {/* 3. MEMBER */}

                    <td className="px-4 py-4">
                      <p className="font-semibold text-slate-800">
                        {log.memberName || "—"}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {log.memberId || "No member ID"}
                      </p>
                    </td>

                    {/* 4. DATE & TIME */}

                    <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                      {log.requestedAt
                        ? new Date(log.requestedAt).toLocaleString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            }
                          )
                        : "—"}
                    </td>

                    {/* 5. TEMPLATE */}

                    <td className="px-4 py-4 text-slate-700">
                      {templateLabel(log.templateName)}
                    </td>

                    {/* 6. DETAILS */}

                    <td
                      className={`max-w-xs px-4 py-4 text-xs ${getDetailStyle(
                        log.status
                      )}`}
                    >
                      {getMessageDetails(log)}
                    </td>

                    {/* 7. ACTIONS */}

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">

                        {/* REQUESTED MESSAGE */}

                        {log.status === "requested" && (
                          <button
                            type="button"
                            disabled={working}
                            onClick={() =>
                              act(log._id, "reject")
                            }
                            className="whitespace-nowrap rounded-lg bg-slate-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
                          >
                            {working
                              ? "Processing…"
                              : "Reject permanently"}
                          </button>
                        )}

                        {/* FAILED MESSAGE */}

                        {log.status === "failed" && (
                          <>
                            <button
                              type="button"
                              disabled={working}
                              onClick={() =>
                                act(log._id, "retry")
                              }
                              className="whitespace-nowrap rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                            >
                              {working
                                ? "Processing…"
                                : "Resend"}
                            </button>

                            <button
                              type="button"
                              disabled={working}
                              onClick={() =>
                                act(log._id, "reject")
                              }
                              className="rounded-lg bg-slate-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {/* NO ACTION REQUIRED */}

                        {["accepted", "rejected"].includes(
                          log.status
                        ) && (
                          <span className="text-xs text-slate-400">
                            No action required
                          </span>
                        )}

                      </div>
                    </td>

                    {/* 8. META MESSAGE ID */}

                    <td className="max-w-[200px] break-all px-4 py-4 font-mono text-xs text-slate-600">
                      {log.metaMessageId || "—"}
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        )}

      </div>
    </section>
  );
}