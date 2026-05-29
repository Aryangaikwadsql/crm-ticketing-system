import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createTicket } from "../services/api";

/**
 * CreateTicketPage — form to submit a new support ticket.
 * Validates inputs client-side before calling the API.
 */
export default function CreateTicketPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    subject: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(null); // holds { ticket_id }

  // Update form state on input change
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field-level error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  // Client-side validation before sending to API
  function validate() {
    const newErrors = {};
    if (!form.customer_name.trim()) newErrors.customer_name = "Name is required";
    if (!form.customer_email.trim()) {
      newErrors.customer_email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customer_email)) {
      newErrors.customer_email = "Enter a valid email address";
    }
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setSubmitting(true);
      const result = await createTicket(form);
      setSuccess(result); // Show success message
    } catch (err) {
      const msg =
        err.response?.data?.errors?.join(", ") ||
        "Something went wrong. Please try again.";
      setApiError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  // ── Success State ─────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-slate-900 mb-1">Ticket Created!</h2>
        <p className="text-slate-500 text-sm mb-1">
          Ticket ID:{" "}
          <span className="font-mono font-medium text-indigo-600">{success.ticket_id}</span>
        </p>
        <p className="text-slate-400 text-xs mb-8">
          Created at {new Date(success.created_at).toLocaleString()}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            className="btn-secondary"
            onClick={() => {
              setSuccess(null);
              setForm({ customer_name: "", customer_email: "", subject: "", description: "" });
            }}
          >
            Create Another
          </button>
          <Link to={`/tickets/${success.ticket_id}`} className="btn-primary">
            View Ticket →
          </Link>
        </div>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="mb-6">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-700 mb-3 inline-block">
          ← Back to tickets
        </Link>
        <h1 className="text-2xl font-semibold text-slate-900">Create New Ticket</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Fill in the details below to open a support ticket.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
        {/* API-level error */}
        {apiError && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
            {apiError}
          </div>
        )}

        {/* Customer Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Customer Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="customer_name"
            className={`input ${errors.customer_name ? "border-red-400 focus:ring-red-300" : ""}`}
            placeholder="Jane Smith"
            value={form.customer_name}
            onChange={handleChange}
          />
          {errors.customer_name && (
            <p className="text-red-500 text-xs mt-1">{errors.customer_name}</p>
          )}
        </div>

        {/* Customer Email */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Customer Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="customer_email"
            className={`input ${errors.customer_email ? "border-red-400 focus:ring-red-300" : ""}`}
            placeholder="jane@example.com"
            value={form.customer_email}
            onChange={handleChange}
          />
          {errors.customer_email && (
            <p className="text-red-500 text-xs mt-1">{errors.customer_email}</p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="subject"
            className={`input ${errors.subject ? "border-red-400 focus:ring-red-300" : ""}`}
            placeholder="Brief summary of the issue"
            value={form.subject}
            onChange={handleChange}
          />
          {errors.subject && (
            <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            rows={5}
            className={`input resize-none ${errors.description ? "border-red-400 focus:ring-red-300" : ""}`}
            placeholder="Describe the issue in detail..."
            value={form.description}
            onChange={handleChange}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-1">
          <Link to="/" className="btn-secondary">
            Cancel
          </Link>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Creating..." : "Create Ticket"}
          </button>
        </div>
      </form>
    </div>
  );
}
