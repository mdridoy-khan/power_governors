export interface Sales {
    id: string;
    customer: string;
    totalAmount: number;
    balance?: number;
    status: string;
    orderId: string;
}