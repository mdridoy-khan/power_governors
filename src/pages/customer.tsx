import CreateCustomerModalContents from '@/components/customer/customer-modal-contents/customer-modal-contents';
import CustomerTable from '@/components/customer/customer-table';
import SecondaryModal from '@/components/shared/secondary-modal/secondary-modal';
import { Button } from '@/components/ui/button';
import useAuthAxios from '@/hooks/useAuthAxios';
import type { Customer } from '@/types/customer';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

// const dummyTasks: Customer[] = [
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
//     {
//         id: 'e1c521c5-82a2-42c4',
//         firstName: 'John Doe',
//         lastName: 'Doe',
//         email: 'johndoe@gmail.com',
//         mobile: '+254713405392',
//         type: 'Internal',
//         tags: ['new', 'active'],
//         address: {
//             street: '123 Main Street',
//             city: 'New York',
//             state: 'NY',
//             zip: '10001',
//             country: 'USA',
//         },
//         createdAt: '10:00 AM - 10/10/2022',
//     },
// ];

export default function Customers() {
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [customers, setSetCustomers] = useState<Customer[]>([]);
    const axios = useAuthAxios();
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState<string | undefined>(undefined);

    const fetchCustomers = async () => {
        try {
            setLoading(true);

            const res = await axios.get("/customers", { params: { page: currentPage, search: search, status: status, } });

            setSetCustomers(res?.data?.data?.data);
            setTotalPages(res?.data?.data?.last_page);

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, [currentPage, search, status]);

    return (
        <div className=" text-black">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">Customer List</h1>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setCreateModalOpen(true)}
                        className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
                    >
                        <Plus className="h-4 w-4" /> Add Customer
                    </Button>
                </div>
            </div>

            <CustomerTable 
                customers={customers}
                refetch={fetchCustomers}
                search={search}
                setSearch={setSearch}
                loading={loading}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                status={status}
                setStatus={setStatus}
            />

            {/* create task modal */}
            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={
                    <img
                        src="https://img.icons8.com/?size=48&id=34028&format=png"
                        className="w-16"
                    />
                }
            >
                <CreateCustomerModalContents handleClose={() => setCreateModalOpen(false)} />
            </SecondaryModal>
        </div>
    );
}
