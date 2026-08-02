import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkStyle =
    "block px-4 py-3 rounded-xl transition hover:bg-violet-600";

  return (
    <aside className="w-72 bg-[#111827] border-r border-gray-800 p-6">

      <h1 className="text-3xl font-bold text-violet-400 mb-10">
        CareerPilot
      </h1>

      <nav className="space-y-3">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-violet-600 text-white" : "text-gray-300"}`
          }
        >
          🏠 Dashboard
        </NavLink>

        <NavLink
          to="/resume"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-violet-600 text-white" : "text-gray-300"}`
          }
        >
          📄 Resume Analyzer
        </NavLink>

        <NavLink
          to="/chat"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-violet-600 text-white" : "text-gray-300"}`
          }
        >
          💬 AI Coach
        </NavLink>

        <NavLink
          to="/roadmap"
          className={({ isActive }) =>
            `${linkStyle} ${isActive ? "bg-violet-600 text-white" : "text-gray-300"}`
          }
        >
          🗺 Career Roadmap
        </NavLink>

      </nav>

    </aside>
  );
}