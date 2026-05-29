const db = require("../database/db");
const { generateTicketId } = require("../utils/generateTicketId");

function createTicket(req, res) {
  const { customer_name, customer_email, subject, description } = req.body;
  const ticket_id = generateTicketId();
  const now = new Date().toISOString();

  db.run(
    `INSERT INTO tickets (ticket_id, customer_name, customer_email, subject, description, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'Open', ?, ?)`,
    [ticket_id, customer_name.trim(), customer_email.trim(), subject.trim(), description.trim(), now, now]
  );

  return res.status(201).json({ success: true, ticket_id, created_at: now });
}

function getAllTickets(req, res) {
  const { search, status } = req.query;
  let query = `SELECT ticket_id, customer_name, customer_email, subject, status, created_at FROM tickets`;
  const params = [];
  const conditions = [];

  if (status && status !== "All") {
    conditions.push(`status = ?`);
    params.push(status);
  }

  if (search && search.trim() !== "") {
    const term = `%${search.trim()}%`;
    conditions.push(`(customer_name LIKE ? OR customer_email LIKE ? OR subject LIKE ? OR description LIKE ? OR ticket_id LIKE ?)`);
    params.push(term, term, term, term, term);
  }

  if (conditions.length > 0) query += ` WHERE ` + conditions.join(" AND ");
  query += ` ORDER BY created_at DESC`;

  const tickets = db.all(query, params);
  return res.json({ success: true, tickets });
}

function getTicketById(req, res) {
  const { ticket_id } = req.params;
  const ticket = db.get(`SELECT * FROM tickets WHERE ticket_id = ?`, [ticket_id]);
  if (!ticket) return res.status(404).json({ success: false, error: "Ticket not found" });

  const notes = db.all(`SELECT * FROM notes WHERE ticket_id = ? ORDER BY created_at ASC`, [ticket_id]);
  return res.json({ success: true, ticket: { ...ticket, notes } });
}

function updateTicket(req, res) {
  const { ticket_id } = req.params;
  const { status, note } = req.body;

  const ticket = db.get(`SELECT * FROM tickets WHERE ticket_id = ?`, [ticket_id]);
  if (!ticket) return res.status(404).json({ success: false, error: "Ticket not found" });

  const now = new Date().toISOString();
  const validStatuses = ["Open", "In Progress", "Closed"];

  if (status && validStatuses.includes(status)) {
    db.run(`UPDATE tickets SET status = ?, updated_at = ? WHERE ticket_id = ?`, [status, now, ticket_id]);
  }

  if (note && note.trim() !== "") {
    db.run(`INSERT INTO notes (ticket_id, note_text, created_at) VALUES (?, ?, ?)`, [ticket_id, note.trim(), now]);
  }

  return res.json({ success: true, updated_at: now });
}

module.exports = { createTicket, getAllTickets, getTicketById, updateTicket };
