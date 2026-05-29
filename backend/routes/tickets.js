const express = require("express");
const router = express.Router();

const {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
} = require("../controllers/ticketController");

const { validateTicketInput } = require("../middleware/validators");

// POST   /api/tickets         → create a new ticket
router.post("/", validateTicketInput, createTicket);

// GET    /api/tickets          → list tickets (with optional search & filter)
router.get("/", getAllTickets);

// GET    /api/tickets/:id      → get one ticket with notes
router.get("/:ticket_id", getTicketById);

// PUT    /api/tickets/:id      → update status and/or add note
router.put("/:ticket_id", updateTicket);

module.exports = router;
