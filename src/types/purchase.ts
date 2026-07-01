export interface Purchase {
    id: number;
    name: string;
    productNo: string;
    productName?: string;
    price: number | string;
    image?: string;
    supplier?: string;
    quantity: number | string;
    status?: string;
    date: string;
    email?: string;
    mobile?: string;
}