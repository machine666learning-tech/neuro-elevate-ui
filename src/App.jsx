import React, { useState, useRef } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Chatbot from "./components/Chatbot";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PersonalDetails from "./pages/PersonalDetails";
import DailyRoutine from "./pages/DailyRoutine";
import ScreenTime from "./pages/ScreenTime";
import UploadEEG from "./pages/UploadEEG";
import MenuSidebar from "./components/MenuSidebar";
import PDFReport from "./pages/PDFReport";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  // 🔹 Store a ref to the PDF Report element (for correct html2canvas/jsPDF targeting)
  const pdfReportRef = useRef();

  const go = (path) => navigate(path);

  return (
    <div className="min-h-screen text-white bg-[#0b1b1f]">
      <Header onMenu={() => setMenuOpen(true)} />
      <MenuSidebar open={menuOpen} onClose={() => setMenuOpen(false)} go={go} />

      <Routes>
        <Route
          path="/"
          element={<Login go={go} setFormData={setFormData} />}
        />
        <Route
          path="/signup"
          element={<Signup go={go} setFormData={setFormData} />}
        />
        <Route
          path="/personal"
          element={
            <PersonalDetails go={go} formData={formData} setFormData={setFormData} />
          }
        />
        <Route
          path="/daily"
          element={
            <DailyRoutine go={go} formData={formData} setFormData={setFormData} />
          }
        />
        <Route
          path="/screentime"
          element={
            <ScreenTime go={go} formData={formData} setFormData={setFormData} />
          }
        />
        <Route
          path="/upload"
          element={
            <UploadEEG
              go={go}
              formData={formData}
              setFormData={setFormData}
              pdfReportRef={pdfReportRef} // 👈 Pass the PDF ref here
            />
          }
        />
        <Route
          path="/report"
          element={<PDFReport go={go} formData={formData} ref={pdfReportRef} />}
        />
      </Routes>

      <Chatbot />
    </div>
  );
}
