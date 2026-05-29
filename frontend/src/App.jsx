import { Routes, Route } from "react-router-dom";
import Navbar from "./layouts/Navbar";
import HomePage from "./pages/HomePage";
import CreateTicketPage from "./pages/CreateTicketPage";
import TicketDetailPage from "./pages/TicketDetailPage";

/**
 * App — top-level component that sets up routing.
 *
 * Routes:
 *   /           → Home (ticket list)
 *   /create     → Create new ticket
 *   /tickets/:ticket_id → Ticket detail
 */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateTicketPage />} />
          <Route path="/tickets/:ticket_id" element={<TicketDetailPage />} />
        </Routes>
      </main>
    </div>
  );
}
