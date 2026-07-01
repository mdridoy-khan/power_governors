
// import TransactionModalContents from "@/components/account/transactions/transaction-modal-contents/transaction-modal-contents";
// import TransactionTable from "@/components/account/transactions/transaction-table";
// import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
// import { Button } from "@/components/ui/button";
// import type { Transaction } from "@/types/transaction";
// import { Plus } from "lucide-react";
// import { useState } from "react";


// export const transactions: Transaction[] = [
//     {
//         id: 1,
//         description: "Office rent payment",
//         account: "Bank Account",
//         category: "Expense",
//         amount: 2500,
//         date: "2025-01-05T10:30:00Z",
//         code: "TXN-0001",
//         chart: "Operating Expenses",
//     },
//     {
//         id: 2,
//         description: "Client project payment received",
//         account: "Bank Account",
//         category: "Income",
//         amount: "5000",
//         date: "2025-01-07T14:15:00Z",
//         code: "TXN-0002",
//         chart: "Revenue",
//     },
//     {
//         id: 3,
//         description: "Office supplies purchase",
//         account: "Cash",
//         category: "Expense",
//         amount: 320.75,
//         date: "2025-01-10T09:20:00Z",
//         code: "TXN-0003",
//         chart: "Office Supplies",
//     },
//     {
//         id: 4,
//         description: "Internet bill payment",
//         account: "Bank Account",
//         category: "Expense",
//         amount: "120",
//         date: "2025-01-12T11:45:00Z",
//         code: "TXN-0004",
//         chart: "Utilities",
//     },
//     {
//         id: 5,
//         description: "Equipment sale",
//         account: "Bank Account",
//         category: "Income",
//         amount: 1500,
//         date: "2025-01-15T16:00:00Z",
//         code: "TXN-0005",
//         chart: "Asset Sales",
//     },
//     {
//         id: 6,
//         description: "Employee salary payment",
//         account: "Bank Account",
//         category: "Expense",
//         amount: 3200,
//         date: "2025-01-20T08:30:00Z",
//         code: "TXN-0006",
//         chart: "Payroll",
//     },
//     {
//         id: 7,
//         description: "Software subscription",
//         account: "Credit Card",
//         category: "Expense",
//         amount: "99.99",
//         date: "2025-01-22T13:10:00Z",
//         code: "TXN-0007",
//         chart: "Subscriptions",
//     },
//     {
//         id: 8,
//         description: "Consulting income",
//         account: "Bank Account",
//         category: "Income",
//         amount: 2200,
//         date: "2025-01-25T15:40:00Z",
//         code: "TXN-0008",
//         chart: "Consulting Revenue",
//     }
// ];


// export default function Transactions() {
//     const [tasks] = useState<Transaction[]>(transactions);
//     const [createModalOpen, setCreateModalOpen] = useState(false);

//     return (
//         <div className=" text-black">
//             {/* Header */}
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
//                 <h1 className="text-base md:text-lg font-semibold">Transaction List</h1>

//                 <div className="flex items-center gap-3">
//                     <Button
//                         onClick={() => setCreateModalOpen(true)}
//                         className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary">
//                         <Plus className="h-4 w-4" /> Add Transaction
//                     </Button>
//                 </div>
//             </div>

//             <TransactionTable transactions={tasks} />

//             {/* create task modal */}
//             <SecondaryModal
//                 isOpen={createModalOpen}
//                 setIsOpen={setCreateModalOpen}
//                 icon={<img src="https://img.icons8.com/?size=50&id=whOR5JoM1Arf&format=png" className="w-16" />}
//             >
//                 <TransactionModalContents handleClose={() => setCreateModalOpen(false)} />
//             </SecondaryModal>
//         </div>
//     );
// }

import TransactionModalContents from "@/components/account/transactions/transaction-modal-contents/transaction-modal-contents";
import TransactionTable from "@/components/account/transactions/transaction-table";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import { Button } from "@/components/ui/button";
import SearchBox from "@/components/ui/search-box";
import type { Transaction } from "@/types/transaction";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import useAuthAxios from "@/hooks/useAuthAxios";
import SelectInput from "@/components/ui/select-input";
import { DatePicker } from "@/components/ui/date-picker";
import { formatFilterDate } from "@/utils/date";

export default function Transactions() {

    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [createModalOpen, setCreateModalOpen] = useState(false);

    const axios = useAuthAxios();

    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState<Date | undefined>(undefined);
    const [endDate, setEndDate] = useState<Date | undefined>(undefined);
    const [status, setStatus] = useState<boolean | undefined>(undefined);

    const fetchTransactions = async () => {
        axios
            .get("/transactions", {
                params: {
                    page: currentPage,
                    search: search,
                    from_date: formatFilterDate(startDate),
                    to_date: formatFilterDate(endDate),
                    status: status !== undefined ? status === true ? 1 : 0 : undefined
                }
            })
            .then((res) => {
                setTransactions(res?.data?.data?.data);
                setTotalPages(res?.data?.data?.last_page);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        fetchTransactions();
    }, [currentPage, search, startDate, endDate, status]);

    return (
        <div className="text-black">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">
                    Transaction List
                </h1>

                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setCreateModalOpen(true)}
                        className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
                    >
                        <Plus className="h-4 w-4" /> Add Transaction
                    </Button>
                </div>
            </div>

            <div className="relative overflow-x-auto bg-white shadow-xs rounded-t-sm border border-default border-b-0">
                <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 lg:items-center justify-between">
                    <SearchBox
                        value={search}
                        onChange={setSearch}
                    />
                    <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
                        <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">
                                Status:
                            </p>
                            <SelectInput
                                triggerClassName="!border-primary !text-primary  rounded-sm  !h-[38px] w-[105px]"
                                iconClassName="text-primary"
                                options={[
                                    { value: true, label: "Active" },
                                    { value: false, label: "Inactive" }
                                ]}
                                value={status}
                                onChange={(value) => setStatus(value)}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">
                                From:
                            </p>
                            <DatePicker buttonClassName="py-[18px]! border-primary! w-[185px]" iconClassName="text-primary!" value={startDate} onChange={(value) => setStartDate(value)} />
                        </div>
                        <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">
                                To:
                            </p>
                            <DatePicker buttonClassName="py-[18px]! border-primary! w-[185px]" iconClassName="text-primary!" value={endDate} onChange={(value) => setEndDate(value)} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Transaction Table */}
            <TransactionTable
                transactions={transactions}
                refetch={fetchTransactions}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
            />

            {/* Create Transaction Modal */}
            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={
                    <img
                        src="https://img.icons8.com/?size=50&id=whOR5JoM1Arf&format=png"
                        className="w-16"
                    />
                }
            >
                <TransactionModalContents
                    handleClose={() => setCreateModalOpen(false)}
                    refetch={fetchTransactions}
                />
            </SecondaryModal>

        </div>
    );
}