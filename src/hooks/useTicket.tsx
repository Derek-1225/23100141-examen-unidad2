import {useReducer,useActionState} from 'react'
import type { TicketItem } from '../types/TicketItemType'
import type { TicketAction } from '../types/TicketAction'

function reducerTicket(state:TicketItem[],action:TicketAction):TicketItem[]{
    switch(action.type){
        //En caso de agregar un nuevo objeto
        case 'ADD':{
            return [...state,action.item]
        }

        //Actualizar el estado del objeto
        case 'STATUS':{
            //Compara un resultado para cambiar su valor
            return state.map(item =>item.id === action.id ? {...item,status: 'Resuelta'} : item) 
        } 

        //Eliminar un objeto
        case "DELETE":{
            return state.filter(item => item.id !== action.id)
        }
    }
}


export const useTicket = () => {
    const [tickets,dispatchTicket] = useReducer(reducerTicket,[] as TicketItem[])

    //Funcion puente para agregar objeto
    function handleAddTicket(ticketData:Omit<TicketItem, 'id'|'status'>){
        const newTicket: TicketItem = {
            id:crypto.randomUUID(),
            ...ticketData,
            status:'Pendiente'
        }
        dispatchTicket({
            type:"ADD",
            item:newTicket
        })
    }

    //Funcion puente para actualizar estado objeto
    function handleStatusTicket(id:string){
        dispatchTicket({
            type:"STATUS",
            id
        })
    }

    //Funcion puente para eliminar objeto
    function handleDeleteTicket(id:string){
        dispatchTicket({
            type:"DELETE",
            id
        })
    }

    const ticketAction = async (prevState: TicketItem[], formData: FormData): Promise<TicketItem[]> => {
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const requester = formData.get("requester") as string
        const description = formData.get("description") as string
        const priority = formData.get("priority") as | "Baja" | "Media" | "Alta"

        if(requester.length>=3 && description.length>=10){
            handleAddTicket({
            requester,
            description,
            priority
            })

            alert("Ticket agregado exitosamente")

            return prevState
        }else{
            if(requester.length<3){
                alert("El nombre debe ser de 3 caracteres o mas")
                
            }
            if(description.length<10){
                alert("La descripcion debe ser de 10 caracteres o mas")
            }
            return prevState
        }
    }

    const [ticketsState,addTicketState,isLoadedAction] = useActionState(ticketAction,[])

    return {
        tickets,
        ticketsState,
        isLoadedAction,
        addTicketState,
        handleAddTicket,
        handleDeleteTicket,
        handleStatusTicket
    }
}