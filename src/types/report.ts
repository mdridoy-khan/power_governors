export interface SpeedLimiter {
    id: string;
    serialNo: string;
    otherDates: string;
    installer: string;
    registration: {
        id: string;
        branch: string;
    };
    customer: {
        name: string;
        email: string;
    };
    status: string;
    synced: boolean;
    renewalDate: string;
    dueDate: string;
    transferDate: string;
}

export interface ProfitAndLoss {
    amount: number;
    account: string;
}

export interface ServiceByOrders {
    legalServices: string;
    service: string;
}

export interface ServiceByVehicle {
    vehicle: string;
    service: string;
    count: number;
}

export interface ProfitAndMargin {
    productName: string;
    soldCount: number;
    buyingPrice: number;
    sellingPrice: number;
    profit: number;
    margin: number;
}

export interface StockLevel {
    productName: string;
    productNumber: string;
    stock: number;
    restock: number;
}

export interface BalanceSheet {
    type: string;
    amount: number;
}