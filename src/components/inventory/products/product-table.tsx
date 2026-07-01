
import { Pagination } from "@/components/shared/paination";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import ActionDropdown from "@/components/shared/table/action-dropdown";
import ImageCell from "@/components/shared/table/image-cell";
import NoItem from "@/components/shared/table/no-item";
import SearchBox from "@/components/ui/search-box";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import config from "@/config";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Product } from "@/types/inventory";
import { cn } from "@/utils/cn";
import { useState } from "react";
import { MdEdit, MdOutlineRemoveRedEye } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { toast } from "react-toastify";
import ProductModalContents from "./product-modal-contents/product-modal-contents";
import ProductViewModalContents from "./product-modal-contents/product-view-modal-contents";

type ProductTableProps = {
    refetch: () => void;
    search: string;
    setSearch: any;
    currentPage: number;
    setCurrentPage: any;
    totalPages: number;
    products: Product[];
};

export default function ProductTable({ refetch, products, search, setSearch, currentPage, setCurrentPage, totalPages }: ProductTableProps) {
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [id, setId] = useState<number | undefined>(undefined)
    const axios = useAuthAxios();

    console.log(products)

    const handleDelete = (id: number) => {
        axios.delete(`/products/${id}`)
            .then(() => {
                toast("Product deleted successfully!", successConfig);
                refetch();
            })
            .catch(() => {
                toast("Error deleting product!", errorConfig);
            });
    };

    return (
        <>
            <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0 rounded-t-sm p-4 ">
                <SearchBox containerClassName="mx-auto lg:ml-auto lg:mr-0" value={search} onChange={setSearch} />
            </div>

            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                <TableHeader>
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Image",
                            "Name",
                            "Stock",
                            "Buying Price",
                            "Selling Price",
                            "Product No",
                            "Actions"
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
                            >
                                <div className={cn("flex items-center gap-1 select-none", h === "Actions" ? "justify-end" : "")}>
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {products?.length > 0 ? (
                        products.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    <ImageCell image={config.baseUrl + item?.image as string} />
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.name}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 space-x-1 flex flex-col gap-2">
                                    {item?.quantity}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.buying_price}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.selling_price}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.product_no}
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm text-right">
                                    <ActionDropdown
                                        actions={[
                                            {
                                                label: "View",
                                                onClick: () => {
                                                    setViewModalOpen(true);
                                                    setId(item.id)
                                                },
                                                color: "text-blue-500 hover:text-blue-500!",
                                                Icon: MdOutlineRemoveRedEye
                                            },
                                            {
                                                label: "Edit",
                                                onClick: () => {
                                                    setEditModalOpen(true);
                                                    setId(item.id)
                                                },
                                                color: "text-green-500 hover:text-green-500!",
                                                Icon: MdEdit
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
                        <NoItem colSpan={7} />
                    )}
                </TableBody>
            </Table>
            <Pagination
                className="mt-4"
                setPage={setCurrentPage}
                page={currentPage}
                totalPages={totalPages}
            />

            {/* modals */}
            <SecondaryModal
                isOpen={editModalOpen}
                setIsOpen={setEditModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=12143&format=png" className="w-16" />}
            >
                <ProductModalContents handleClose={() => setEditModalOpen(false)} editId={id} refetch={refetch} />
            </SecondaryModal>

            <SecondaryModal
                isOpen={viewModalOpen}
                setIsOpen={setViewModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=12143&format=png" className="w-16" />}
            >
                <ProductViewModalContents id={id}  />
            </SecondaryModal>
        </>
    )
}
