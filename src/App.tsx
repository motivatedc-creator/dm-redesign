/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import TheMethod from "./pages/TheMethod";
import Repair from "./pages/Repair";
import Performance from "./pages/Performance";
import DiagnosticIntake from "./pages/DiagnosticIntake";
import DiagnosticStack from "./pages/DiagnosticStack";
import { BackgroundGrid } from "./components/UI";

// Multi-step form needs to be available at both routes per spec
const IntakePage = () => <DiagnosticIntake />;

const Placeholder = ({ name }: { name: string }) => (
  <div className="pt-40 pb-20 px-5 max-w-[1280px] mx-auto min-h-screen">
    <h1 className="font-display text-5xl text-text-primary mb-8 uppercase tracking-widest">{name}</h1>
    <p className="text-text-muted text-xl uppercase tracking-widest font-mono opacity-50">This section is being populated with the latest Engineering Files.</p>
  </div>
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <BackgroundGrid />
      <div className="flex flex-col min-h-screen relative z-0">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/the-method" element={<TheMethod />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/repair" element={<Repair />} />
            <Route path="/autopsies" element={<Placeholder name="Engineering Autopsies Library" />} />
            <Route path="/repair/diagnostic-intake" element={<IntakePage />} />
            <Route path="/the-file-you-own" element={<Placeholder name="The File You Own" />} />
            <Route path="/the-diagnostic-stack" element={<DiagnosticStack />} />
            <Route path="/contact" element={<Navigate to="/the-method" replace />} />
            <Route path="/about" element={<Navigate to="/the-method" replace />} />
            <Route path="/refused-jobs" element={<Placeholder name="Refused Jobs" />} />
            <Route path="*" element={<Placeholder name="404 - FAULT DETECTED" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}


