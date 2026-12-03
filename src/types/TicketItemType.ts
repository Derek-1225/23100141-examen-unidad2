export interface TicketItem{
    id: string,
    requester: string,
    description: string,
    priority: 'Baja' | 'Media' | 'Alta',
    status: 'Pendiente' | 'Resuelta',
}