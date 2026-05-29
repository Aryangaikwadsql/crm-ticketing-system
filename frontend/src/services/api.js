import axios from "axios";

// Base URL from environment variable (set in .env file)
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: { "Content-Type": "application/json" },
});

/**
 * Fetch all tickets, optionally filtered by status and/or search term.
 * @param {string} search - Search query string
 * @param {string} status - Status filter ("Open", "In Progress", "Closed", "All")
 */
export async function getTickets(search = "", status = "") {
  const params = {};
  if (search) params.search = search;
  if (status && status !== "All") params.status = status;

  const response = await api.get("/tickets", { params });
  return response.data.tickets;
}

/**
 * Fetch a single ticket by its ticket_id (e.g., "TKT-001").
 * @param {string} ticketId
 */
export async function getTicketById(ticketId) {
  const response = await api.get(`/tickets/${ticketId}`);
  return response.data.ticket;
}

/**
 * Create a new ticket.
 * @param {{ customer_name, customer_email, subject, description }} data
 */
export async function createTicket(data) {
  const response = await api.post("/tickets", data);
  return response.data;
}

/**
 * Update a ticket's status and/or add a note.
 * @param {string} ticketId
 * @param {{ status?, note? }} data
 */
export async function updateTicket(ticketId, data) {
  const response = await api.put(`/tickets/${ticketId}`, data);
  return response.data;
}
