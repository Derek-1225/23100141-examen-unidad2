import { useContext } from "react";
import type { TicketItem } from "../types/TicketItemType";
import { TicketContext } from "../context/TicketContext";

interface TicketItemProp{
  ticket:TicketItem
}

export default function TicketItem({ticket}:TicketItemProp) {
  const {handleStatusTicket,handleDeleteTicket} = useContext(TicketContext)
  return (
    <article className="ticket">
      <div className="ticket-top"><span className="ticket-id">Id Solicitud: {ticket.id}</span><div className="badges"><span className={`badge priority-${ticket.priority.toLowerCase()}`}>{ticket.priority}</span><span className={`badge status-${ticket.status.toLowerCase()}`}>{ticket.status}</span></div></div>
      <h3>{ticket.description}</h3><p className="requester">Solicitante: {ticket.requester}</p>
      <div className="ticket-actions">
        { ticket.status==="Pendiente" ? <button className="button secondary" type="button" onClick={()=>handleStatusTicket(ticket.id)}>Marcar como resuelta</button> : ""}
        <button className="button danger" type="button" onClick={()=>handleDeleteTicket(ticket.id)}>Eliminar</button></div>
    </article>
  );
}