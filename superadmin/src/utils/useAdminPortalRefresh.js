import { useEffect } from "react";

export const ADMIN_PORTAL_REFRESH_EVENT = "ljka-admin-portal-refresh";

export const useAdminPortalRefresh = (refresh) => {
  useEffect(() => {
    window.addEventListener(ADMIN_PORTAL_REFRESH_EVENT, refresh);
    return () => window.removeEventListener(ADMIN_PORTAL_REFRESH_EVENT, refresh);
  }, [refresh]);
};
