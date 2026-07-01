// export interface Ticket {
//     id: string;
//     name: string;
//     type: string;
//     priority: string;
//     issue: string;
//     notes: string;
//     status: string;
//     assignedTo: {
//         name: string;
//         image: string;
//     };
// }

// Assigned User
export interface AssignedTo {
    id: number;
    fname: string
    lname: string
}

//  Customer 
export interface Customer {
    id: number;
    fname:string;
    lname: string
}

// Single Ticket
export interface Tickets {
    id: number;
    assigned_to: AssignedTo;
    customer_id: string;
    ticket_id: string;
    type: string;
    priority:string;
    issue: string;
    status: string;
    notes: string;
    created_at: string;
    updated_at: string;
    customer: Customer;
}

// Ticket Statistics 
export interface TicketStatistics {
    allTickets: number;
    openTickets: number;
    closedTickets: number;
    pendingTickets: number;
    resolvedTickets: number;
    onholdTickets: number;
}

// Full Data
export interface TicketData  {
    tickets: Tickets[];
    statistics: TicketStatistics;
}

// Root API Response
export interface TicketApiResponse  {
    success: boolean;
    data: TicketData;
    message: string;
}

// ticket state
export interface TicketsState {
  tickets: Tickets[];
  statistics: TicketStatistics;
  loading: boolean;
  error: string | null;
}