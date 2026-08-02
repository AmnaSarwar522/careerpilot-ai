import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/common/Sidebar";

import DashboardPage from "./pages/DashboardPage";
import ResumePage from "./pages/ResumePage";
import ChatPage from "./pages/ChatPage";
import RoadmapPage from "./pages/RoadmapPage";

export default function App() {
  return (
    <div className="flex min-h-screen bg-[#0B1120]">

      <Sidebar />

      <main className="flex-1 p-10">

        <Routes>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="/resume" element={<ResumePage />} />

          <Route path="/chat" element={<ChatPage />} />

          <Route path="/roadmap" element={<RoadmapPage />} />

        </Routes>

      </main>

    </div>
  );
} 