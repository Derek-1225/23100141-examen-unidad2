import type { TicketItem } from "../types/TicketItemType"
import { createContext } from "react"

type TicketContextValue={
    tickets:TicketItem[],
    ticketsState:TicketItem[],
    isLoadedAction:boolean,
    addTicketState:(formData:FormData) => void,
    handleAddTicket: (ticketData: Omit<TicketItem, "id" | "status">)=>void,
    handleDeleteTicket:(id:string)=>void,
    handleStatusTicket:(id:string)=>void
}

export const TicketContext = createContext<TicketContextValue>({
    tickets:[],
    ticketsState: [],
    isLoadedAction:false,
    addTicketState:()=>{},
    handleAddTicket:()=>{},
    handleDeleteTicket: ()=>{},
    handleStatusTicket: ()=>{}
})