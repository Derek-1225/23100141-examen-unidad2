import { useContext, useReducer, useState } from "react";
import { TicketContext } from "../context/TicketContext";
import type { TicketItem } from "../types/TicketItemType";

function eventInputReducer(prev:TicketItem,next:object){
  return{...prev,...next}
}

export default function TicketForm() {
  const {addTicketState,isLoadedAction} = useContext(TicketContext)
  const [formValues] = useState<TicketItem>({id:"",description:"",requester:"",status:"Pendiente",priority:"Baja"})
  const [inputValue, dispatchInputValue] = useReducer(eventInputReducer,formValues)
  return (
    <section className="panel" aria-labelledby="form-title">
      <div className="section-heading"><span className="step">01</span><div><h2 id="form-title">Nueva solicitud</h2><p>Describe brevemente lo que necesitas.</p></div></div>
      <form className="ticket-form" noValidate action={addTicketState}>
        <div className="field"><label htmlFor="requester">Solicitante</label>
          <input id="requester" name="requester" placeholder="Ej. Ana López" autoComplete="name" 
          value={inputValue.requester}
          onChange={(e) => dispatchInputValue({ requester: e.target.value })}
          />
          <small>Mínimo 3 caracteres.</small>
          {
            inputValue.requester.trim().length<3 ?
            <p className="danger field-error">El nombre debe tener mas de 3 caracteres</p> : ""
          }
        </div>
        <div className="field">
          <label htmlFor="description">Descripción</label>
          <textarea id="description" name="description" rows={4} placeholder="Ej. No puedo acceder al correo" 
            value={inputValue.description}
            onChange={(e) => dispatchInputValue({ description: e.target.value})}
          />
          <small>Mínimo 10 caracteres.</small>
          {
            inputValue.description.trim().length<10 ?
            <p className="danger field-error">La descripcion debe tener al menos 10 caracteres</p> : ""
          }
        </div>
        <div className="field">
          <label htmlFor="priority">Prioridad</label>
          <select id="priority" name="priority" 
            value={inputValue.priority}
            onChange={(e) => dispatchInputValue({ priority: e.target.value})}
          >
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
        </div>
        <div className="feedback" aria-live="polite"></div>
        <button className="button primary" type="submit" disabled={isLoadedAction}>{ isLoadedAction ? "Registrando...." : "Registrar solicitud"}</button>
      </form>
    </section>
  );
}
