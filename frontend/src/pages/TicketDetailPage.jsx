import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getTicketById, updateTicket } from "../services/api";
import StatusBadge from "../components/StatusBadge";

const STATUSES = ["Open", "In Progress", "Closed"];

/**
 * TicketDetailPage — shows full ticket info, status updater, and notes.
 */
export default function TicketDetailPage() {
  const { ticket_id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Status update state
  const [selectedStatus, setSelectedStatus] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  // Note state
  const [noteText, setNoteText] = useState("");
  const [addingNote, setAddingNote] = useState(false);
  const [noteMsg, setNoteMsg] = useState("");

  // Fetch ticket data on mount
  useEffect(() => {
    fetchTicket();
  }, [ticket_id]);

  async function fetchTicket() {
    try {
      setLoading(true);
      setError("");
      const data = await getTicketById(ticket_id);
      setTicket(data);
      setSelectedStatus(data.status);
    } catch (err) {
      setError("Ticket not found or server error.");
    } finally {
      setLoading(false);
    }
  }

  // Update ticket status
  async function handleStatusUpdate() {
    if (selectedStatus === ticket.status) {
      setStatusMsg("Status is already set to this value.");
      return;
    }
    try {
      setUpdatingStatus(true);
      setStatusMsg("");
      await updateTicket(ticket_id, { status: selectedStatus });
      setStatusMsg("Status updated successfully!");
      setTicket((prev) => ({ ...prev, status: selectedStatus }));
    } catch {
      setStatusMsg("Failed to update status.");
    } finally {
      setUpdatingStatus(false);
    }
  }

  // Add a note to the ticket
  async function handleAddNote() {
    if (!noteText.trim()) return;
    try {
      setAddingNote(true);
      setNoteMsg("");
      const result = await updateTicket(ticket_id, { note: noteText });
      // Refresh ticket data to get updated notes list
      const updated = await getTicketById(ticket_id);
      setTicket(updated);
      setNoteText("");
      setNoteMsg("Note added!");
    } catch {
      setNoteMsg("Failed to add note.");
    } finally {
      setAddingNote(false);
    }
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // ── States ────────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-slate-400 text-sm">
        Loading ticket...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-red-500 text-sm mb-4">{error}</p>
        <Link to="/" className="btn-secondary">
          ← Back to tickets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Breadcrumb */}
      <Link to="/" className="text-sm text-slate-500 hover:text-slate-700 inline-block">
        ← All Tickets
      </Link>

      {/* Ticket Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
          <div>
            <span className="font-mono text-sm text-indigo-600 font-medium">{ticket.ticket_id}</span>
            <h1 className="text-xl font-semibold text-slate-900 mt-1">{ticket.subject}</h1>
          </div>
          <StatusBadge status={ticket.status} />
        </div>

        {/* Customer Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-4 mt-4">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-0.5">Customer</p>
            <p className="text-sm font-medium text-slate-800">{ticket.customer_name}</p>
            <p className="text-sm text-slate-500">{ticket.customer_email}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-0.5">Timestamps</p>
            <p className="text-xs text-slate-600">Created: {formatDate(ticket.created_at)}</p>
            <p className="text-xs text-slate-600">Updated: {formatDate(ticket.updated_at)}</p>
          </div>
        </div>

        {/* Description */}
        <div className="border-t border-slate-100 pt-4 mt-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Description</p>
          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
            {ticket.description}
          </p>
        </div>
      </div>

      {/* Status Update Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-4">Update Status</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            className="input sm:w-48"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={handleStatusUpdate}
            className="btn-primary"
            disabled={updatingStatus}
          >
            {updatingStatus ? "Saving..." : "Update Status"}
          </button>
        </div>
        {statusMsg && (
          <p className={`text-xs mt-2 ${statusMsg.includes("success") ? "text-emerald-600" : "text-red-500"}`}>
            {statusMsg}
          </p>
        )}
      </div>

      {/* Notes / Comments Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-4">
          Notes{" "}
          <span className="text-slate-400 font-normal text-sm">
            ({ticket.notes.length})
          </span>
        </h2>

        {/* Existing notes */}
        {ticket.notes.length === 0 ? (
          <p className="text-sm text-slate-400 mb-5">No notes yet. Add one below.</p>
        ) : (
          <div className="space-y-3 mb-5">
            {ticket.notes.map((note) => (
              <div
                key={note.id}
                className="bg-slate-50 border border-slate-100 rounded-lg px-4 py-3"
              >
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {note.note_text}
                </p>
                <p className="text-xs text-slate-400 mt-1.5">{formatDate(note.created_at)}</p>
              </div>
            ))}
          </div>
        )}

        {/* Add Note */}
        <div className="border-t border-slate-100 pt-4">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Add a Note
          </label>
          <textarea
            rows={3}
            className="input resize-none mb-3"
            placeholder="Write a note or internal comment..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <button
            onClick={handleAddNote}
            className="btn-primary"
            disabled={addingNote || !noteText.trim()}
          >
            {addingNote ? "Adding..." : "Add Note"}
          </button>
          {noteMsg && (
            <p className={`text-xs mt-2 ${noteMsg.includes("added") ? "text-emerald-600" : "text-red-500"}`}>
              {noteMsg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
