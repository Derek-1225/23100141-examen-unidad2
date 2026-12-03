import { useContext } from "react";
import { TicketContext } from "../context/TicketContext";

export default function TicketSummary() {
  const {tickets}=useContext(TicketContext)
  return (
    <section className="summary" aria-label="Resumen de solicitudes">
      <article className="stat"><span>Total de solicitudes</span><strong>{tickets.length}</strong></article>
      <article className="stat"><span>Pendientes</span><strong className="text-amber">{tickets.reduce((acc,ticket) => ticket.status==="Pendiente" ? acc+1 : acc ,0)}</strong></article>
      <article className="stat"><span>Resueltas</span><strong className="text-green">{tickets.reduce((acc,ticket) => ticket.status==="Resuelta" ? acc+1 : acc ,0)}</strong></article>
    </section>
  );
}