import { type TicketItem } from "./TicketItemType";
export type TicketAction =
| {type: "ADD";item:TicketItem}
| {type: "STATUS";id:string}
| {type: "DELETE";id:string}