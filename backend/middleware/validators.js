/**
 * Validates the request body for creating a ticket.
 * Checks that all required fields are present and non-empty.
 */
function validateTicketInput(req, res, next) {
  const { customer_name, customer_email, subject, description } = req.body;

  const errors = [];

  if (!customer_name || customer_name.trim() === "") {
    errors.push("customer_name is required");
  }

  if (!customer_email || customer_email.trim() === "") {
    errors.push("customer_email is required");
  } else if (!isValidEmail(customer_email)) {
    errors.push("customer_email must be a valid email address");
  }

  if (!subject || subject.trim() === "") {
    errors.push("subject is required");
  }

  if (!description || description.trim() === "") {
    errors.push("description is required");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next(); // All good, move to the controller
}

/**
 * Simple email format check using regex.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Global error handler — catches any errors passed via next(err).
 */
function errorHandler(err, req, res, next) {
  console.error("❌ Server Error:", err.message);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    message: err.message,
  });
}

module.exports = { validateTicketInput, errorHandler };
