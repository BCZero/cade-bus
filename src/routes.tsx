import { createBrowserRouter } from "react-router";
import SplashScreen from "./screens/SplashScreen";
import Onboarding1 from "./screens/Onboarding1";
import Onboarding2 from "./screens/Onboarding2";
import Onboarding3 from "./screens/Onboarding3";
import Login from "./screens/Login";
import Home from "./screens/Home";
import MapView from "./screens/MapView";
import RouteDisplay from "./screens/RouteDisplay";
import SafetyModule from "./screens/SafetyModule";
import AlertsCollaborative from "./screens/AlertsCollaborative";
import SendAlert from "./screens/SendAlert";
import NewsBoard from "./screens/NewsBoard";
import DigitalWallet from "./screens/DigitalWallet";
import Notifications from "./screens/Notifications";
import Profile from "./screens/Profile";

export const router = createBrowserRouter([
  { path: "/", Component: SplashScreen },
  { path: "/onboarding-1", Component: Onboarding1 },
  { path: "/onboarding-2", Component: Onboarding2 },
  { path: "/onboarding-3", Component: Onboarding3 },
  { path: "/login", Component: Login },
  { path: "/home", Component: Home },
  { path: "/map", Component: MapView },
  { path: "/route", Component: RouteDisplay },
  { path: "/safety", Component: SafetyModule },
  { path: "/alerts", Component: AlertsCollaborative },
  { path: "/send-alert", Component: SendAlert },
  { path: "/news", Component: NewsBoard },
  { path: "/wallet", Component: DigitalWallet },
  { path: "/notifications", Component: Notifications },
  { path: "/profile", Component: Profile },
], { basename: '/cade-bus' });
