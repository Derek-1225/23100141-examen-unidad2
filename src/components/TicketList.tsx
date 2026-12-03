import { useContext } from 'react';
import TicketItem from './TicketItem.tsx';
import { TicketContext } from '../context/TicketContext.ts';
import EmptyState from './EmptyState.tsx';

export default function TicketList() {
  const {tickets} = useContext(TicketContext)
  return (
    <section className="panel list-panel" aria-labelledby="list-title">
      {
        tickets.length<1 ? <EmptyState/> 
        :
        <>
          <div className="section-heading"><span className="step">02</span><div><h2 id="list-title">Solicitudes registradas</h2><p>Consulta su prioridad y actualiza su estado.</p></div></div>
          <div className="ticket-list">
            {tickets.map(ticket=>(
              <TicketItem key={ticket.id} ticket={ticket}/>
            ))}
          </div>
        </>
      }
    </section>
  );
}