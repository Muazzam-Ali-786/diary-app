"use client";

import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import DiaryDetailPage from "./pages/DiaryDetailPage.jsx";
import ComposePage from "./pages/ComposePage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { ToastProvider } from "./hooks/useToast.jsx";
import { makeServer } from "./mirage/server.js";

let server;

function App() {
  useEffect(() => {
    if (!server) {
      server = makeServer({ environment: "development" });
    }
  }, []);

  return (
    <ToastProvider>
      <Router>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/diary/:id"
              element={
                <ProtectedRoute>
                  <DiaryDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/compose"
              element={
                <ProtectedRoute>
                  <ComposePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/compose/:id"
              element={
                <ProtectedRoute>
                  <ComposePage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AnimatePresence>
      </Router>
    </ToastProvider>
  );
}

export default App;
