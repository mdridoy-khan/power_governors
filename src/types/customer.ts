export interface Customer {
    id: number;
    fname: string;
    lname: string;
    mobile: string;
    email?: string;
    type: string;
    company_name: string;
    created_at: string;
    tags: string[];
    city: string;
    // loading: boolean;
    // address?: {
    //     street: string;
    //     city: string;
    //     state: string;
    //     zip: string;
    //     country: string;
    // };
}