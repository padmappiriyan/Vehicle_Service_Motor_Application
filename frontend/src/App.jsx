import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import GarageDetails from "./pages/GarageDetails";
import AIAssistant from "./pages/AIAssistant";
import FloatingNavbar from "./components/Navbar";
import Garage from "./pages/Garage";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ScrollToTop from "./components/ScrollToTop";

function AppContent() {
  const location = useLocation();
  const hideNav = ["/signup", "/login"].includes(location.pathname);

  return (
    <>
      {/* Floating Navbar – hidden on auth pages */}
      {!hideNav && (
        <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-6">
          <FloatingNavbar />
        </div>
      )}

      {/* Pages */}
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/garages" element={<Garage />} />
          <Route path="/garage/:placeId" element={<GarageDetails />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>

        {/* Adds a scroll-to-top floating button globally */}
        <ScrollToTop />
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
