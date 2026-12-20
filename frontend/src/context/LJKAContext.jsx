import React, {
  createContext,
  useCallback,
  useEffect,
  useState,
} from "react";

import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const LJKAContext = createContext(null);

const MEMBER_IDLE_TIMEOUT_MS = 24 * 60 * 60 * 1000;
const MEMBER_IDLE_STORAGE_KEY = "ljka_member_last_activity_at";
const MEMBER_ACTIVITY_SYNC_MS = 15 * 60 * 1000;

const LJKAContextProvider = ({ children }) => {

  const navigate = useNavigate();

  const LJKA_TITLE = {
    english: "Lakhdatar Jeevan Kalyan Association",
    hindi: "लखदातार जीवन कल्याण एसोसिएशन",
    short: "LJKA",
  };

  const contactInfo = {
    email: "",
    whatsapp: "",
    phone: "",
    officeAddress: "",
  };

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL;


  /* =====================================================
     STATES
  ===================================================== */

  const [search, setSearch] = useState("");

  const [showSearch, setShowSearch] = useState(false);

  const [token, setToken] = useState("");

  const [user, setUser] = useState(null);
  const [profileRevision, setProfileRevision] = useState(0);

  const [appLoading, setAppLoading] = useState(true);
  const [sahyogAlert, setSahyogAlert] = useState(null);
  const [sahyogAlerts, setSahyogAlerts] = useState([]);


  /* =====================================================
     GET USER LIST
     Existing functionality
  ===================================================== */
  const getSahyogAlert = useCallback(async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/sahyog-alert`,
        {
          // Alerts are time-sensitive.  A cache-buster ensures a visitor does
          // not keep receiving a previously cached single-alert response.
          params: { _: Date.now() },
        }
      );

      if (data?.success) {
        const alerts = Array.isArray(data.alerts)
          ? data.alerts
          : data.alert ? [data.alert] : [];
        setSahyogAlerts(alerts);
        setSahyogAlert(alerts[0] || null);
      } else {
        setSahyogAlert(null);
        setSahyogAlerts([]);
      }
    } catch (error) {
      // 404 simply means there is currently no active alert.
      if (error.response?.status !== 404) {
        console.error(
          "GET SAHYOG ALERT ERROR:",
          error
        );
      }

      setSahyogAlert(null);
      setSahyogAlerts([]);
    }
  }, [backendUrl]);

  /* =====================================================
     GET LOGGED-IN USER PROFILE
  ===================================================== */

  const getUserProfile = useCallback(async () => {

    try {

      const savedToken =
        localStorage.getItem("token");


      /* -----------------------------------------------
         NO TOKEN
      ----------------------------------------------- */

      if (!savedToken) {

        setUser(null);

        return {
          user: null,
          message: "No auth token available",
        };
      }


      /* -----------------------------------------------
         API REQUEST
      ----------------------------------------------- */

      const { data } = await axios.get(
        `${backendUrl}/api/user/profile`,
        {
          headers: {
            Authorization:
              `Bearer ${savedToken}`,
          },
        }
      );


      /* -----------------------------------------------
         SUCCESS
      ----------------------------------------------- */

      if (data?.success) {

        setUser(data.user);
        setProfileRevision((revision) => revision + 1);

        return {
          user: data.user,
        };
      }


      /* -----------------------------------------------
         API RETURNED FAILURE
      -----------------------------------------------
      */

      const errorMessage =
        data?.message ||
        "Unable to fetch profile";

      toast.error(errorMessage);

      return {
        user: null,
        message: errorMessage,
      };


    } catch (error) {

      console.error(
        "GET USER PROFILE ERROR:",
        error
      );


      /* -----------------------------------------------
         INVALID / EXPIRED TOKEN
      ----------------------------------------------- */

      if (
        error.response?.status === 401
      ) {

        localStorage.removeItem("token");

        localStorage.removeItem(
          "userName"
        );

        localStorage.removeItem(
          "kycCompleted"
        );
        localStorage.removeItem(MEMBER_IDLE_STORAGE_KEY);
        localStorage.removeItem("ljka_kyc_draft");
        localStorage.removeItem("ljka_kyc_update_draft");

        setToken("");

        setUser(null);

        navigate("/login");

        return {
          user: null,
          message: "Invalid or expired token",
        };
      }

      const errorMessage =
        error.response?.data?.message ||
        "Failed to fetch profile";

      toast.error(errorMessage);

      return {
        user: null,
        message: errorMessage,
      };

    }

  }, [backendUrl, navigate]);


  /* =====================================================
     LOGOUT
  ===================================================== */

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem(
      "kycCompleted"
    );
    localStorage.removeItem(MEMBER_IDLE_STORAGE_KEY);
    localStorage.removeItem("ljka_kyc_draft");
    localStorage.removeItem("ljka_kyc_update_draft");
    sessionStorage.removeItem(
      "ljka_kyc_in_progress"
    );

    setToken("");
    setUser(null);
    setSearch("");
    setShowSearch(false);
    // Return members to the public home page and prevent Back from restoring
    // the now-logged-out member portal route.
    navigate("/", { replace: true });


    toast.success(
      "Logged out successfully 👋"
    );
  };


  /* =====================================================
     APP INITIALIZATION
  ===================================================== */

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const savedToken = localStorage.getItem("token");

        if (savedToken) {
          setToken(savedToken);
          await Promise.all([getUserProfile(), getSahyogAlert()]);
        } else {
          await getSahyogAlert();
        }

      } catch (error) {
        console.error(
          "APP INITIALIZATION ERROR:",
          error
        );
      } finally {
        setAppLoading(false);
      }
    };

    initializeApp();
  }, [getUserProfile, getSahyogAlert]);

  useEffect(() => {
    if (!token) return undefined;

    let lastServerSyncAt = 0;
    const clearExpiredSession = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("userName");
      localStorage.removeItem("kycCompleted");
      localStorage.removeItem(MEMBER_IDLE_STORAGE_KEY);
      localStorage.removeItem("ljka_kyc_draft");
      localStorage.removeItem("ljka_kyc_update_draft");
      setToken("");
      setUser(null);
      navigate("/login", { replace: true });
      toast.info("Your session expired after 24 hours of inactivity. Please log in again.");
    };
    const storedActivity = Number(localStorage.getItem(MEMBER_IDLE_STORAGE_KEY));
    if (storedActivity && Date.now() - storedActivity >= MEMBER_IDLE_TIMEOUT_MS) {
      clearExpiredSession();
      return undefined;
    }
    if (!storedActivity) localStorage.setItem(MEMBER_IDLE_STORAGE_KEY, String(Date.now()));

    const recordActivity = () => {
      const now = Date.now();
      const latest = Number(localStorage.getItem(MEMBER_IDLE_STORAGE_KEY));
      if (latest && now - latest >= MEMBER_IDLE_TIMEOUT_MS) {
        clearExpiredSession();
        return;
      }
      localStorage.setItem(MEMBER_IDLE_STORAGE_KEY, String(now));
      if (now - lastServerSyncAt >= MEMBER_ACTIVITY_SYNC_MS) {
        lastServerSyncAt = now;
        getUserProfile();
      }
    };
    const checkIdle = () => {
      const latest = Number(localStorage.getItem(MEMBER_IDLE_STORAGE_KEY));
      if (latest && Date.now() - latest >= MEMBER_IDLE_TIMEOUT_MS) clearExpiredSession();
    };
    const events = ["pointerdown", "keydown", "touchstart", "scroll"];
    events.forEach((event) => window.addEventListener(event, recordActivity, { passive: true }));
    const timer = window.setInterval(checkIdle, 60_000);
    return () => {
      events.forEach((event) => window.removeEventListener(event, recordActivity));
      window.clearInterval(timer);
    };
  }, [token, navigate, getUserProfile]);

  // Keep a member portal open-state fresh after an administrator verifies a
  // payment, without making the member manually refresh the browser.
  useEffect(() => {
    if (!token) return undefined;
    const refreshProfileWhenVisible = () => {
      if (document.visibilityState === "visible") getUserProfile();
    };
    const timer = window.setInterval(refreshProfileWhenVisible, 30_000);
    window.addEventListener("focus", refreshProfileWhenVisible);
    document.addEventListener("visibilitychange", refreshProfileWhenVisible);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshProfileWhenVisible);
      document.removeEventListener("visibilitychange", refreshProfileWhenVisible);
    };
  }, [token, getUserProfile]);

  // Alerts are managed independently of a visitor's session. Refreshing them
  // while the site remains open lets a newly published alert appear without a
  // manual reload, while keeping the request rate intentionally low.
  useEffect(() => {
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") getSahyogAlert();
    };
    const timer = window.setInterval(getSahyogAlert, 30_000);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [getSahyogAlert]);


  /* =====================================================
     CONTEXT VALUE
  ===================================================== */

  const value = {

    /* Backend */
    backendUrl,

    /* App */
    appLoading,

    /* Sahyog Alert */
    sahyogAlert,
    sahyogAlerts,
    getSahyogAlert,

    /* Authentication */
    token,
    setToken,

    /* Current logged-in user */
    user,
    setUser,
    getUserProfile,
    profileRevision,

    /* Search */
    search,
    setSearch,

    showSearch,
    setShowSearch,

    /* Navigation */
    navigate,
    LJKA_TITLE,

    /* Logout */
    logout,
    contactInfo,
  };


  return (
    <LJKAContext.Provider value={value}>
      {children}
    </LJKAContext.Provider>
  );
};


export default LJKAContextProvider;
