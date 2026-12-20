import { useState } from "react";
import { RefreshCw } from "lucide-react";

export default function RefreshButton({
  onRefresh,
  loading = false,
  className = "",
}) {
  const [refreshing, setRefreshing] = useState(false);
  const isBusy = loading || refreshing;

  const refresh = async () => {
    if (isBusy) return;
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <button
      type="button"
      onClick={refresh}
      disabled={isBusy}
      aria-label="Refresh data"
      aria-busy={isBusy}
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#78081c]/40 hover:bg-[#78081c]/5 hover:text-[#78081c] disabled:cursor-wait disabled:opacity-60 ${className}`}
    >
      <RefreshCw size={15} className={isBusy ? "animate-spin" : ""} />
      {isBusy ? "Refreshing…" : "Refresh"}
    </button>
  );
}
