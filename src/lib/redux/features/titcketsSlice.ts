
import type { TicketData, TicketsState } from "@/types/ticket";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: TicketsState = {
    tickets: [],
    statistics: {
    allTickets: 0,
    openTickets: 0,
    closedTickets: 0,
    pendingTickets: 0,
    resolvedTickets: 0,
    onholdTickets: 0,
  },
  loading: false,
  error: null,
}

export const ticketsSlice = createSlice({
    name: "tickets",
    initialState,
    reducers: {
        fetchTicketsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchTicketsSuccess: (state, action: PayloadAction<TicketData>) => {
            state.loading = false;
            state.tickets = action.payload.tickets;
            state.statistics = action.payload.statistics;
        },
        fetchTicketsFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearTickets: (state) => {
            state.tickets = [];
            state.statistics = initialState.statistics;
        }
    }
})
export const {fetchTicketsStart, fetchTicketsSuccess, fetchTicketsFailure, clearTickets} = ticketsSlice.actions;
export default ticketsSlice.reducer