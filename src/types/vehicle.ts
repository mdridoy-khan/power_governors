export interface Vehicle {
    id: number;
    make: string;
    model: string;
    chassis_number: string;
    number_plate: string;
    yearOfManufacture?: number | string;
    engineSize?: number | string;
}