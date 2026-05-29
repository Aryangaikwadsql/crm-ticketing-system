import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getTickets } from "../services/api";
import StatusBadge from "../components/StatusBadge";

const STATUSES = ["All", "Open", "In Progress", "Closed"];

/**
 * Home Page — lists all tickets with real-time search and status filter.
 */
export default function HomePage() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tickets whenever search or status filter changes
  useEffect(() => {
    fetchTickets();
  }, [search, status]);

  async function fetchTickets() {
    try {
      setLoading(true);
      setError("");
      const data = await getTickets(search, status);
      setTickets(data);
    } catch (err) {
      setError("Failed to load tickets. Is the backend running?");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // Format ISO date string to readable format
  function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Support Tickets</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {loading ? "Loading..." : `${tickets.length} ticket${tickets.length !== 1 ? "s" : ""} found`}
          </p>
        </div>
        <Link to="/create" className="btn-primary self-start sm:self-auto">
          + New Ticket
        </Link>
      </div>

      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          className="input flex-1"
          placeholder="Search by name, email, subject, ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="input sm:w-44"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s === "All" ? "All Statuses" : s}
            </option>
          ))}
        </select>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-4">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-16 text-slate-400 text-sm">Loading tickets...</div>
      )}

      {/* Empty State */}
      {!loading && !error && tickets.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-400 text-sm mb-4">No tickets found</p>
          <Link to="/create" className="btn-primary">
            Create your first ticket
          </Link>
        </div>
      )}

      {/* Ticket Table */}
      {!loading && tickets.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          {/* Desktop Table */}
          <table className="w-full hidden sm:table">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-5 py-3">
                  Ticket ID
                </th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-5 py-3">
                  Customer
                </th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-5 py-3">
                  Subject
                </th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-5 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide px-5 py-3">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tickets.map((ticket) => (
                <tr
                  key={ticket.ticket_id}
                  className="hover:bg-slate-50 transition cursor-pointer"
                >
                  <td className="px-5 py-3.5">
                    <Link
                      to={`/tickets/${ticket.ticket_id}`}
                      className="font-mono text-sm text-indigo-600 hover:underline font-medium"
                    >
                      {ticket.ticket_id}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="text-sm font-medium text-slate-800">{ticket.customer_name}</div>
                    <div className="text-xs text-slate-400">{ticket.customer_email}</div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-slate-700 max-w-xs truncate">
                    {ticket.subject}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-500">
                    {formatDate(ticket.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile Card List */}
          <div className="sm:hidden divide-y divide-slate-100">
            {tickets.map((ticket) => (
              <Link
                key={ticket.ticket_id}
                to={`/tickets/${ticket.ticket_id}`}
                className="block px-4 py-4 hover:bg-slate-50"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs text-indigo-600 font-medium">
                    {ticket.ticket_id}
                  </span>
                  <StatusBadge status={ticket.status} />
                </div>
                <p className="text-sm font-medium text-slate-800 truncate">{ticket.subject}</p>
                <p className="text-xs text-slate-500 mt-0.5">{ticket.customer_name}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
