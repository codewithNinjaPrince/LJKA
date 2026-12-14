import { Component, lazy, Suspense, useContext, useEffect } from "react";
import { Routes, Route, useLocation, Navigate, } from "react-router-dom";
import { LJKAContext } from "./context/LJKAContext";
import PublicLayout from "./layouts/PublicLayout";
import UserLayout from "./layouts/UserLayout";
import Home from "./pages/Home";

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
const ViewKanyadanSahyog = lazy(() => import("./pages/user/ViewKanyadanSahyog"));
const UploadKanyadan = lazy(() => import("./pages/user/UploadKanyadan"));
const ViewAllSahyog = lazy(() => import("./pages/user/ViewAllSahyog"));
const UploadSahyog = lazy(() => import("./pages/user/UploadSahyog"));
const RaiseClaim = lazy(() => import("./pages/user/RaiseClaim"));
const VyawasthaShulk = lazy(() => import("./pages/user/VyawasthaShulk"));

class PortalErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    const staleAsset = /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(error?.message || "");
    const reloadKey = "ljka_portal_asset_recovery";
    if (staleAsset && !sessionStorage.getItem(reloadKey)) {
      sessionStorage.setItem(reloadKey, "1");
      window.location.reload();
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <div className="grid min-h-screen place-items-center bg-[var(--ljka-bg)] px-5 text-center"><div><h1 className="text-xl font-bold text-[#5a0615]">This page needs a refresh</h1><p className="mt-2 text-sm text-[var(--ljka-muted)]">Your portal session was updated in the background.</p><button onClick={() => window.location.reload()} className="mt-5 rounded-lg bg-[#78081c] px-4 py-2.5 text-sm font-bold text-white">Refresh page</button></div></div>;
  }
}

const AuthRoute = ({ children }) => {
  const { token, user, appLoading } = useContext(LJKAContext);
  const location = useLocation();

  if (appLoading) {
    return null;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.kycCompleted) {
    return <Navigate to="/kyc" replace />;
  }

  // A completed KYC is not an active membership. Keep the member on the
  // Vyawastha payment screen until their payment has been verified.
  if (
    user.membershipPaymentStatus !== "paid" &&
    location.pathname !== "/user/vyawastha-shulk"
  ) {
    return <Navigate to="/user/vyawastha-shulk" replace />;
  }

  return children;
};


const KYCGuard = ({ children }) => {
  const { token, user, appLoading } = useContext(LJKAContext);

  if (appLoading) {
    return null;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.kycCompleted) {
    return <Navigate to={
      user.membershipPaymentStatus === "paid"
        ? "/user/view-profile"
        : "/user/vyawastha-shulk"
    } replace />;
  }

  return children;
};

const BeneficiaryRestrictedRoute = ({ children }) => {
  const { user, appLoading } = useContext(LJKAContext);
  if (appLoading) return null;
  return user?.sahyogBeneficiary ? <Navigate to="/user/view-profile" replace /> : children;
};


const AuthPageGuard = ({ children }) => {
  const { token, user, appLoading } = useContext(LJKAContext);

  if (appLoading) {
    return null;
  }

  if (!token || !user) {
    return children;
  }

  if (!user.kycCompleted) {
    return <Navigate to="/kyc" replace />;
  }

  return <Navigate to={
    user.membershipPaymentStatus === "paid"
      ? "/user/view-profile"
      : "/user/vyawastha-shulk"
  } replace />;
};

const App = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <PortalErrorBoundary>
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-[var(--ljka-bg)] text-sm font-medium text-[var(--ljka-muted)]">Loading…</div>}>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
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
        <Route path="/niyamawali" element={<Niyamawali />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/sahyog-list" element={<SahyogList />} />
        <Route path="/sahyog-list/donations" element={<SahyogDonations />} />
        <Route path="/sahyog-list/late-members" element={<SahyogLateMembers />} />
        <Route path="/sahyog-list/:id" element={<SahyogDetails />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/user-list" element={<UserList />} />
        <Route path="/vyawastha-list" element={<VyawasthaList />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* KYC keeps the member portal visible, but locks navigation until the
          required profile data has been safely completed. */}
      <Route
        path="/kyc"
        element={
          <KYCGuard>
            <UserLayout kycLocked />
          </KYCGuard>
        }
      >
        <Route index element={<KYC />} />
      </Route>

      <Route
        path="/user"
        element={
          <AuthRoute>
            <UserLayout />
          </AuthRoute>
        }
      >
        <Route
          path="/user/id-card"
          element={<DownloadIdCard />}
        />
        <Route path="view-profile" element={<ViewProfile />} />
        <Route path="update-profile" element={<KYC />} />
        <Route path="update-password" element={<UpdatePassword />} />
        <Route path="kanyadan-list" element={<ViewKanyadanSahyog />} />
        <Route path="upload-kanyadan" element={<UploadKanyadan />} />
        <Route path="all-sahyog" element={<ViewAllSahyog />} />
        <Route path="upload-sahyog" element={<BeneficiaryRestrictedRoute><UploadSahyog /></BeneficiaryRestrictedRoute>} />
        <Route path="raise-claim" element={<BeneficiaryRestrictedRoute><RaiseClaim /></BeneficiaryRestrictedRoute>} />
        <Route path="/user/vyawastha-shulk" element={<VyawasthaShulk />} />

      </Route>
    </Routes>
    </Suspense>
    </PortalErrorBoundary>
  );
};

export default App;
