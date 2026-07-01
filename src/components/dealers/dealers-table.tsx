import { Pagination } from '@/components/shared/paination';
import SecondaryModal from '@/components/shared/secondary-modal/secondary-modal';
import SearchBox from '@/components/ui/search-box';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { errorConfig, successConfig } from '@/constants/react-toastify';
import useAuthAxios from '@/hooks/useAuthAxios';
import type { Dealers } from '@/types/dealers';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/date';
import { useState } from 'react';
import { IoBanOutline } from 'react-icons/io5';
import { MdEdit } from 'react-icons/md';
import { RiDeleteBin6Line } from "react-icons/ri";
import { toast } from 'react-toastify';
import ActionDropdown from '../shared/table/action-dropdown';
import NoItem from '../shared/table/no-item';
import { Badge } from '../ui/badge';
import DealersModelContents from './dealers-model-contents/dealers-model-contents';

type DealersTableProps = {
    refetch: () => void;
    search: string;
    setSearch: any;
    currentPage: number;
    setCurrentPage: any;
    totalPages: number;
    dealers: Dealers[];
};

export default function DealersTable({
    refetch,
    dealers,
    search,
    setSearch,
    currentPage,
    setCurrentPage,
    totalPages
}: DealersTableProps) {

    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editId, setEditId] = useState<number | undefined>(undefined);
    const axios = useAuthAxios();

    const handleDelete = (id: number) => {
        axios.delete(`/dealers/${id}`)
            .then(() => {
                toast("Dealer deleted successfully!", successConfig);
                refetch();
            })
            .catch(() => {
                toast("Error deleting dealer!", errorConfig);
            });
    };

    const handleToggleStatus = (id: number, status: boolean) => {
        const formData = new FormData();
        formData.append("status", `${status === true ? 0 : 1}`);
        axios.post(`/dealers/status/${id}`, formData)
            .then(() => {
                toast("Status updated!", successConfig);
                refetch();
            })
            .catch(() => {
                toast("Error updating status!", errorConfig);
            });
    };

    return (
        <>
            {/* Search */}
            <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0 rounded-t-sm p-4">
                <SearchBox
                    containerClassName="mx-auto lg:ml-auto lg:mr-0"
                    value={search}
                    onChange={setSearch}
                />
            </div>

            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                <TableHeader>
                    <TableRow className="border-b border-gray-200">
                        {['Name', "Vendor Code", "Number Of Service", 'Quota', 'Created At', 'Status', 'Actions'].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === 'Actions' ? 'text-right w-[120px]' : ''
                                    }`}
                            >
                                <div
                                    className={cn(
                                        'flex items-center gap-1 select-none',
                                        h === 'Actions' ? 'justify-end' : ''
                                    )}
                                >
                                    {h === 'Name' ? (
                                        <>
                                            {/* <Checkbox className="mr-4" />  */}
                                            {h}
                                        </>
                                    ) : (
                                        h
                                    )}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {dealers?.length > 0 ? (
                        dealers.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >

                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.service}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.vendor_code}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.number_of_service}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.cost_per_service}
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {formatDate(item?.created_at)}
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    <Badge
                                        variant="outline"
                                        className={
                                            item?.status
                                                ? "bg-green-100 text-green-800 border-green-300"
                                                : "bg-red-100 text-red-800 border-red-300"
                                        }
                                    >
                                        {item?.status ? 'Active' : 'Inactive'}
                                    </Badge>
                                </TableCell>

                                {/* Actions */}
                                <TableCell className="px-4 py-3 text-sm text-right">
                                    <ActionDropdown
                                        actions={[
                                            {
                                                label: "Edit",
                                                onClick: () => {
                                                    setEditModalOpen(true);
                                                    setEditId(item.id);
                                                },
                                                color: "text-green-500 hover:text-green-500!",
                                                Icon: MdEdit
                                            },
                                            {
                                                label: item?.status ? "Deactivate" : "Activate",
                                                onClick: () => handleToggleStatus(item.id, item?.status),
                                                color: "text-red-500 hover:text-red-500!",
                                                Icon: IoBanOutline
                                            },
                                            {
                                                label: "Delete",
                                                onClick: () => handleDelete(item.id),
                                                color: "text-red-500 hover:text-red-500!",
                                                Icon: RiDeleteBin6Line
                                            },
                                        ]}
                                    />
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <NoItem />
                    )}
                </TableBody>
            </Table>

            {/* Pagination */}
            <Pagination
                className="mt-4"
                setPage={setCurrentPage}
                page={currentPage}
                totalPages={totalPages}
            />

            {/* Edit Modal */}
            <SecondaryModal
                isOpen={editModalOpen}
                setIsOpen={setEditModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=20750&format=png" className="w-16" />}
            >
                <DealersModelContents
                    handleClose={() => setEditModalOpen(false)}
                    editId={editId}
                    refetch={refetch}
                />
            </SecondaryModal>
        </>
    );
}