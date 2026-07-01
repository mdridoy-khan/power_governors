
import SpeedLimitersTable from "@/components/reports/speed-limiters-table";
import type { SpeedLimiter } from "@/types/report";
import { useState } from "react";


export const speedLimiters: SpeedLimiter[] = [
    {
        id: "SL-001",
        serialNo: "SN-A91KX2",
        otherDates: "2025-12-10T00:00:00.000Z",
        installer: "Rahman Tech Services",
        registration: {
            id: "REG-1001",
            branch: "Dhaka North"
        },
        customer: {
            name: "GreenLine Transport Ltd.",
            email: "contact@greenline.com"
        },
        status: "active",
        synced: true,
        renewalDate: "2026-12-10T00:00:00.000Z",
        dueDate: "2026-01-10T00:00:00.000Z",
        transferDate: "2025-12-15T00:00:00.000Z"
    },
    {
        id: "SL-002",
        serialNo: "SN-B77PQ9",
        otherDates: "2025-11-01T00:00:00.000Z",
        installer: "SafeDrive Solutions",
        registration: {
            id: "REG-1002",
            branch: "Chattogram"
        },
        customer: {
            name: "City Logistics",
            email: "support@citylogistics.com"
        },
        status: "maintenance",
        synced: false,
        renewalDate: "2026-11-01T00:00:00.000Z",
        dueDate: "2025-12-01T00:00:00.000Z",
        transferDate: "2025-11-05T00:00:00.000Z"
    },
    {
        id: "SL-003",
        serialNo: "SN-K55LM2",
        otherDates: "2025-10-20T00:00:00.000Z",
        installer: "Velocity Installers",
        registration: {
            id: "REG-1003",
            branch: "Khulna"
        },
        customer: {
            name: "Rapid Movers",
            email: "info@rapidmovers.com"
        },
        status: "inactive",
        synced: true,
        renewalDate: "2026-10-20T00:00:00.000Z",
        dueDate: "2025-11-20T00:00:00.000Z",
        transferDate: "2025-10-25T00:00:00.000Z"
    },
    {
        id: "SL-004",
        serialNo: "SN-ZX11P4",
        otherDates: "2026-01-08T00:00:00.000Z",
        installer: "Rahman Tech Services",
        registration: {
            id: "REG-1004",
            branch: "Sylhet"
        },
        customer: {
            name: "NorthEast Transport",
            email: "contact@netransport.com"
        },
        status: "active",
        synced: true,
        renewalDate: "2027-01-08T00:00:00.000Z",
        dueDate: "2026-02-08T00:00:00.000Z",
        transferDate: "2026-01-12T00:00:00.000Z"
    },
    {
        id: "SL-005",
        serialNo: "SN-Q83LW7",
        otherDates: "2025-09-28T00:00:00.000Z",
        installer: "SafeDrive Solutions",
        registration: {
            id: "REG-1005",
            branch: "Rajshahi"
        },
        customer: {
            name: "Padma Freight Co.",
            email: "admin@padmafreight.com"
        },
        status: "decommissioned",
        synced: false,
        renewalDate: "2026-09-28T00:00:00.000Z",
        dueDate: "2025-10-28T00:00:00.000Z",
        transferDate: "2025-10-01T00:00:00.000Z"
    },
    {
        id: "SL-006",
        serialNo: "SN-MN64R8",
        otherDates: "2026-02-10T00:00:00.000Z",
        installer: "Velocity Installers",
        registration: {
            id: "REG-1006",
            branch: "Dhaka South"
        },
        customer: {
            name: "Express Cargo",
            email: "service@expresscargo.com"
        },
        status: "active",
        synced: true,
        renewalDate: "2027-02-10T00:00:00.000Z",
        dueDate: "2026-03-10T00:00:00.000Z",
        transferDate: "2026-02-12T00:00:00.000Z"
    }
];



export default function SpeedLimiters() {
    const [tasks] = useState<SpeedLimiter[]>(speedLimiters);

    return (
        <div className=" text-black">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">Speed Limiters List</h1>
            </div>

            <SpeedLimitersTable speedLimiters={tasks} />
        </div>
    );
}
