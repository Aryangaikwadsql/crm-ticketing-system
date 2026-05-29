const db = require("../database/db");

function generateTicketId() {
  const lastTicket = db.get(
    `SELECT ticket_id FROM tickets ORDER BY id DESC LIMIT 1`
  );
  if (!lastTicket) return "TKT-001";
  const lastNumber = parseInt(lastTicket.ticket_id.split("-")[1], 10);
  return `TKT-${String(lastNumber + 1).padStart(3, "0")}`;
}

module.exports = { generateTicketId };
