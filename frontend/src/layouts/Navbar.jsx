import { Link, useLocation } from "react-router-dom";

/**
 * Top navigation bar — shows app name and active route highlighting.
 */
export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-2 text-indigo-600 font-semibold text-base">
          <span className="w-7 h-7 bg-indigo-600 rounded-md flex items-center justify-center text-white text-xs font-bold">
            SD
          </span>
          SupportDesk
        </Link>

        {/* Nav Links */}
        <nav className="flex items-center gap-1">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              pathname === "/"
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            All Tickets
          </Link>
          <Link
            to="/create"
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              pathname === "/create"
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            + New Ticket
          </Link>
        </nav>
      </div>
    </header>
  );
}
