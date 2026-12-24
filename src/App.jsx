import { lazy } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { GuestOnly, RequireAuth } from "./components/RouteGuards";
import { AuthProvider } from "./context/AuthProvider";
import { ToastProvider } from "./context/ToastProvider";
import Home from "./pages/Home";

const Explore = lazy(() => import("./pages/Explore"));
const GameDetails = lazy(() => import("./pages/GameDetails"));
const Shelf = lazy(() => import("./pages/Shelf"));
const About = lazy(() => import("./pages/About"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const Profile = lazy(() => import("./pages/Profile"));
const AccountSettings = lazy(() => import("./pages/AccountSettings"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="explore" element={<Explore />} />
            <Route path="game/:id" element={<GameDetails />} />
            <Route path="shelf" element={<Shelf />} />
            <Route path="developers" element={<About />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route element={<GuestOnly />}>
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
            </Route>
            <Route element={<RequireAuth />}>
              <Route path="my-profile" element={<Profile />} />
              <Route path="update-profile" element={<AccountSettings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ToastProvider>
    </AuthProvider>
  );
}
