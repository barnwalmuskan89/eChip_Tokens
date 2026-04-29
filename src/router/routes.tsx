import { createBrowserRouter, Navigate } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import Dashboard from "../pages/app/Dashboard";
import Wallet from "../pages/app/Wallet";
import GamingLobby from "../pages/app/GamingLobby";
import GameRoom from "../pages/app/GameRoom";
import Payments from "../pages/app/Payments";
import Profile from "../pages/app/Profile";

import AdminLayout from "../layout/AdminLayout";
import AdminLogin from "../pages/admin/AdminLogin";
import AMLCases from "../pages/admin/AMLCases";
import SARReports from "../pages/admin/SARReports";
import TravelRule from "../pages/admin/TravelRule";
import KYCQueue from "../pages/admin/KYCQueue";
import Users from "../pages/admin/Users";

import MarketingLayout from "../layout/MarketingLayout";
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Token from "../pages/public/Token";
import Pricing from "../pages/public/Pricing";
import Blog from "../pages/public/Blog";
import Contact from "../pages/public/Contact";
import AMLPolicy from "../pages/public/AMLPolicy";
import KYCPolicy from "../pages/public/KYCPolicy";
import TermsOfService from "../pages/public/TermsOfService";
import PrivacyPolicy from "../pages/public/PrivacyPolicy";
import LobbyPreview from "../pages/public/LobbyPreview";
import GamePages from "../pages/public/GamePages";
import ApiDocs from "../pages/public/ApiDocs";
import SDKs from "../pages/public/SDKs";
import WebAppProduct from "../pages/public/WebAppProduct";
import MobileAppProduct from "../pages/public/MobileAppProduct";
import MerchantToolsProduct from "../pages/public/MerchantToolsProduct";
import TokenEcosystem from "../pages/public/TokenEcosystem";
import WalletEcosystem from "../pages/public/WalletEcosystem";
import GamingPlatformEcosystem from "../pages/public/GamingPlatformEcosystem";
import PaymentsEcosystem from "../pages/public/PaymentsEcosystem";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import ForgotPassword from "../pages/public/ForgotPassword";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/",
    element: <MarketingLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "token", element: <Token /> },
      { path: "pricing", element: <Pricing /> },
      { path: "blog", element: <Blog /> },
      { path: "contact", element: <Contact /> },
      { path: "gaming/lobby", element: <LobbyPreview /> },
      { path: "gaming/games", element: <GamePages /> },
      { path: "developers/api", element: <ApiDocs /> },
      { path: "developers/sdks", element: <SDKs /> },
      { path: "products/web-app", element: <WebAppProduct /> },
      { path: "products/mobile-app", element: <MobileAppProduct /> },
      { path: "products/merchant-tools", element: <MerchantToolsProduct /> },
      { path: "ecosystem/token", element: <TokenEcosystem /> },
      { path: "ecosystem/wallet", element: <WalletEcosystem /> },
      { path: "ecosystem/gaming-platform", element: <GamingPlatformEcosystem /> },
      { path: "ecosystem/payments", element: <PaymentsEcosystem /> },
      { path: "compliance", element: <Navigate to="/compliance/aml" replace /> },
      { path: "compliance/aml", element: <AMLPolicy /> },
      { path: "compliance/kyc", element: <KYCPolicy /> },
      { path: "compliance/terms", element: <TermsOfService /> },
      { path: "compliance/privacy", element: <PrivacyPolicy /> },
    ],
  },
  {
    path: "/app",
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "wallet", element: <Wallet /> },
      { path: "gaming", element: <GamingLobby /> },
      { path: "gaming/:game", element: <GameRoom /> },
      { path: "payments", element: <Payments /> },
      { path: "profile", element: <Profile /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Navigate to="aml-cases" replace /> },
      { path: "overview", element: <Navigate to="aml-cases" replace /> },
      { path: "aml-cases", element: <AMLCases /> },
      { path: "sar-reports", element: <SARReports /> },
      { path: "travel-rule", element: <TravelRule /> },
      { path: "kyc-queue", element: <KYCQueue /> },
      { path: "users", element: <Users /> },
    ],
  },
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },
]);
