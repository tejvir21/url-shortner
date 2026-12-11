import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Loader } from "./components/Loader";
import { decryptData } from "./components/helpers/secure";

// Dashboard and Analytics are account-only areas (the API also enforces this).
function RequireAuth({ children }) {
  let user = null;
  try {
    user = decryptData(localStorage.getItem("user"));
  } catch {
    user = null;
  }
  return user ? children : <Navigate to="/login" replace />;
}

// Route-level code splitting keeps the initial bundle small.
const Intro = lazy(() => import("./pages/Intro"));
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Analytics = lazy(() => import("./pages/Analytics"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Logout = lazy(() => import("./pages/Logout"));
const RedirectPage = lazy(() => import("./pages/RedirectPage"));
const NotFoundPage = lazy(() => import("./pages/404"));

const RESERVED = new Set([
  "home", "dashboard", "analytics", "about", "contact",
  "login", "signup", "logout", "forgot-password", "reset-password", "404",
]);

function Shell() {
  const { pathname } = useLocation();
  const segment = pathname.replace(/^\/|\/$/g, "");
  const isRedirect = segment && !segment.includes("/") && !RESERVED.has(segment);

  return (
    <div className="flex min-h-screen flex-col">
      {!isRedirect && <Header />}
      <main className="flex-1">
        <Suspense fallback={<Loader label="Loading page" />}>
          <Routes>
            <Route path="/" element={<Intro />} />
            <Route path="/home" element={<Home />} />
            <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
            <Route path="/analytics" element={<RequireAuth><Analytics /></RequireAuth>} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/logout" element={<Logout />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/:shortId" element={<RedirectPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      {!isRedirect && <Footer />}
      <Toaster
        position="top-center"
        theme="system"
        richColors
        closeButton
        toastOptions={{ className: "font-sans" }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <Router>
        <Shell />
      </Router>
    </ThemeProvider>
  );
}
