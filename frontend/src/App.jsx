
import {
  Component,
  lazy,
  Suspense,
  useContext,
  useEffect,
} from "react";

import {
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import { LJKAContext } from "./context/LJKAContext";
import { useLanguage } from "./context/LanguageContext";

import PublicLayout from "./layouts/PublicLayout";
import UserLayout from "./layouts/UserLayout";
import Home from "./pages/Home";

// ==========================================
// LAZY LOADED PAGES
// ==========================================

const AboutUs = lazy(() => import("./pages/AboutUs"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const Niyamawali = lazy(() => import("./pages/Niyamawali"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Register = lazy(() => import("./pages/Register"));

const SahyogList = lazy(() => import("./pages/SahyogList"));
const SahyogDetails = lazy(() => import("./pages/SahyogDetails"));
const SahyogDonations = lazy(() => import("./pages/SahyogDonations"));
const SahyogLateMembers = lazy(() => import("./pages/SahyogLateMembers"));

const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const UserList = lazy(() => import("./pages/UserList"));
const VyawasthaList = lazy(() => import("./pages/VyawasthaList"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const KYC = lazy(() => import("./pages/KYC"));

const ViewProfile = lazy(() => import("./pages/user/ViewProfile"));
const DownloadIdCard = lazy(() => import("./pages/user/DownloadIdCard"));
const UpdatePassword = lazy(() => import("./pages/user/UpdatePassword"));

const ViewKanyadanSahyog = lazy(
  () => import("./pages/user/ViewKanyadanSahyog")
);

const UploadKanyadan = lazy(
  () => import("./pages/user/UploadKanyadan")
);

const ViewAllSahyog = lazy(
  () => import("./pages/user/ViewAllSahyog")
);

const UploadSahyog = lazy(
  () => import("./pages/user/UploadSahyog")
);

const RaiseClaim = lazy(
  () => import("./pages/user/RaiseClaim")
);

const VyawasthaShulk = lazy(
  () => import("./pages/user/VyawasthaShulk")
);

// ==========================================
// ENGLISH & HINDI CONTENT
// ==========================================

const appContent = {
  en: {
    loading: "Loading…",

    refreshTitle: "This page needs a refresh",

    refreshDescription:
      "Your portal session was updated in the background.",

    refreshButton: "Refresh page",
  },

  hi: {
    loading: "लोड हो रहा है…",

    refreshTitle: "इस पेज को रिफ्रेश करना आवश्यक है",

    refreshDescription:
      "आपके पोर्टल सत्र को बैकग्राउंड में अपडेट किया गया है।",

    refreshButton: "पेज रिफ्रेश करें",
  },
};

// ==========================================
// PORTAL ERROR BOUNDARY
// ==========================================

class PortalErrorBoundary extends Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error) {
    const staleAsset =
      /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
        error?.message || ""
      );

    const reloadKey = "ljka_portal_asset_recovery";

    if (
      staleAsset &&
      !sessionStorage.getItem(reloadKey)
    ) {
      sessionStorage.setItem(reloadKey, "1");
      window.location.reload();
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const t = this.props.content || appContent.hi;

    return (
      <div className="grid min-h-screen place-items-center bg-[var(--ljka-bg)] px-5 text-center">

        <div>

          <h1 className="text-xl font-bold text-[#5a0615]">
            {t.refreshTitle}
          </h1>

          <p className="mt-2 text-sm text-[var(--ljka-muted)]">
            {t.refreshDescription}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-[#78081c] px-4 py-2.5 text-sm font-bold text-white"
          >
            {t.refreshButton}
          </button>

        </div>

      </div>
    );
  }
}

// ==========================================
// BILINGUAL ERROR BOUNDARY WRAPPER
// ==========================================

const BilingualErrorBoundary = ({ children }) => {
  const { language } = useLanguage();

  const t = appContent[language] || appContent.hi;

  return (
    <PortalErrorBoundary content={t}>
      {children}
    </PortalErrorBoundary>
  );
};

// ==========================================
// BILINGUAL LOADING SCREEN
// ==========================================

const PageLoading = () => {
  const { language } = useLanguage();

  const t = appContent[language] || appContent.hi;

  return (
    <div
      className="grid min-h-screen place-items-center bg-[var(--ljka-bg)] text-sm font-medium text-[var(--ljka-muted)]"
      aria-live="polite"
      role="status"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="h-9 w-9 animate-spin rounded-full border-4 border-[var(--ljka-border)] border-t-[var(--ljka-primary)]" />
        <span>{t.loading}</span>
      </div>
    </div>
  );
};

// ==========================================
// AUTHENTICATION ROUTE GUARD
// ==========================================

const AuthRoute = ({ children }) => {
  const { token, user, appLoading } =
    useContext(LJKAContext);

  const location = useLocation();

  if (appLoading) {
    return <PageLoading />;
  }

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!user.kycCompleted) {
    return <Navigate to="/kyc" replace />;
  }

  // Completed KYC does not mean active membership.
  // Redirect unpaid members to the payment page.

  if (
    user.membershipPaymentStatus !== "paid" &&
    location.pathname !== "/user/vyawastha-shulk"
  ) {
    return (
      <Navigate
        to="/user/vyawastha-shulk"
        replace
      />
    );
  }

  return children;
};

// ==========================================
// KYC ROUTE GUARD
// ==========================================

const KYCGuard = ({ children }) => {
  const { token, user, appLoading } =
    useContext(LJKAContext);

  if (appLoading) {
    return <PageLoading />;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.kycCompleted) {
    return (
      <Navigate
        to={
          user.membershipPaymentStatus === "paid"
            ? "/user/view-profile"
            : "/user/vyawastha-shulk"
        }
        replace
      />
    );
  }

  return children;
};

// ==========================================
// BENEFICIARY ROUTE GUARD
// ==========================================

const BeneficiaryRestrictedRoute = ({ children }) => {
  const { user, appLoading } = useContext(LJKAContext);

  if (appLoading) {
    return <PageLoading />;
  }

  return user?.sahyogBeneficiary ? (
    <Navigate to="/user/view-profile" replace />
  ) : (
    children
  );
};

// ==========================================
// LOGIN / REGISTER ROUTE GUARD
// ==========================================

const AuthPageGuard = ({ children }) => {
  const { token, user, appLoading } =
    useContext(LJKAContext);

  if (appLoading) {
    return <PageLoading />;
  }

  if (!token || !user) {
    return children;
  }

  if (!user.kycCompleted) {
    return <Navigate to="/kyc" replace />;
  }

  return (
    <Navigate
      to={
        user.membershipPaymentStatus === "paid"
          ? "/user/view-profile"
          : "/user/vyawastha-shulk"
      }
      replace
    />
  );
};

// ==========================================
// MAIN APP
// ==========================================

const App = () => {
  const { pathname } = useLocation();

  // Scroll to top whenever the route changes.

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [pathname]);

  return (
    <BilingualErrorBoundary>

      <Suspense fallback={<PageLoading />}>

        <Routes>

          {/* =====================================
              PUBLIC ROUTES
          ===================================== */}

          <Route element={<PublicLayout />}>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/about"
              element={<AboutUs />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="/login"
              element={
                <AuthPageGuard>
                  <Login />
                </AuthPageGuard>
              }
            />

            <Route
              path="/register"
              element={
                <AuthPageGuard>
                  <Register />
                </AuthPageGuard>
              }
            />

            <Route
              path="/niyamawali"
              element={<Niyamawali />}
            />

            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />

            <Route
              path="/sahyog-list"
              element={<SahyogList />}
            />

            <Route
              path="/sahyog-list/donations"
              element={<SahyogDonations />}
            />

            <Route
              path="/sahyog-list/late-members"
              element={<SahyogLateMembers />}
            />

            <Route
              path="/sahyog-list/:id"
              element={<SahyogDetails />}
            />

            <Route
              path="/terms-conditions"
              element={<TermsConditions />}
            />

            <Route
              path="/user-list"
              element={<UserList />}
            />

            <Route
              path="/vyawastha-list"
              element={<VyawasthaList />}
            />

            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />

          </Route>

          {/* =====================================
              KYC ROUTE
          ===================================== */}

          <Route
            path="/kyc"
            element={
              <KYCGuard>
                <UserLayout kycLocked />
              </KYCGuard>
            }
          >

            <Route
              index
              element={<KYC />}
            />

          </Route>

          {/* =====================================
              AUTHENTICATED USER ROUTES
          ===================================== */}

          <Route
            path="/user"
            element={
              <AuthRoute>
                <UserLayout />
              </AuthRoute>
            }
          >

            <Route
              path="id-card"
              element={<DownloadIdCard />}
            />

            <Route
              path="view-profile"
              element={<ViewProfile />}
            />

            <Route
              path="update-profile"
              element={<KYC />}
            />

            <Route
              path="update-password"
              element={<UpdatePassword />}
            />

            <Route
              path="kanyadan-list"
              element={<ViewKanyadanSahyog />}
            />

            <Route
              path="upload-kanyadan"
              element={<UploadKanyadan />}
            />

            <Route
              path="all-sahyog"
              element={<ViewAllSahyog />}
            />

            <Route
              path="upload-sahyog"
              element={
                <BeneficiaryRestrictedRoute>
                  <UploadSahyog />
                </BeneficiaryRestrictedRoute>
              }
            />

            <Route
              path="raise-claim"
              element={
                <BeneficiaryRestrictedRoute>
                  <RaiseClaim />
                </BeneficiaryRestrictedRoute>
              }
            />

            <Route
              path="vyawastha-shulk"
              element={<VyawasthaShulk />}
            />

          </Route>

        </Routes>

      </Suspense>

    </BilingualErrorBoundary>
  );
};

export default App;
