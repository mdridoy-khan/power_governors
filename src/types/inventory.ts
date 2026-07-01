export interface Product {
    id: number;
    name: string;
    product_no: string;
    chassis_number: string;
    category: string;
    color: string;
    manufacturer: string;
    model: string;
    make: string;
    measurement: string;
    buying_price: string;
    selling_price: string;
    image: null | File | string;
    supplier: string;
    // stock: string;
    bottom_level: string;
    quantity: string;
}

export interface StockMovement {
    id: number;
    movement: string;
    product: string;
    quantity: number;
    updatedBy: string;
    timeStamp: string;
    type: string;
}