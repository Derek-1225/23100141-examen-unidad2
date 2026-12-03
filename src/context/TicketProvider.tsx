import { type ReactNode } from 'react'
import { useTicket } from '../hooks/useTicket'
import { TicketContext } from './TicketContext'

type TicketProviderProps = {
    children:ReactNode
}

export const TicketProvider = ({children}:TicketProviderProps) => {
    const {tickets,ticketsState,isLoadedAction,handleAddTicket,handleStatusTicket,handleDeleteTicket,addTicketState} = useTicket()
    return(
        <TicketContext.Provider 
            value={{
                tickets,ticketsState,handleAddTicket,handleDeleteTicket,handleStatusTicket,addTicketState,isLoadedAction
            }}
        >
            {children}
        </TicketContext.Provider>
    )
}