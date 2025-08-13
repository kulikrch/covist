import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import StartCommand from "./pages/StartCommand";
import VacancyCommand from "./pages/VacancyCommand";
import HistoryCommand from "./pages/HistoryCommand";
import StatsCommand from "./pages/StatsCommand";
import ResumeUpload from "./pages/ResumeUpload";
import JobSearch from "./pages/JobSearch";
import AdminPanel from "./pages/AdminPanel";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/start" element={<StartCommand />} />
            <Route path="/vacancy" element={<VacancyCommand />} />
            <Route path="/history" element={<HistoryCommand />} />
            <Route path="/stats" element={<StatsCommand />} />
            <Route path="/resume-upload" element={<ResumeUpload />} />
            <Route path="/job-search" element={<JobSearch />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/profile" element={<UserProfile />} />
          </Routes>
        </Layout>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;