
import ProductModalContents from "@/components/inventory/products/product-modal-contents/product-modal-contents";
import ProductTable from "@/components/inventory/products/product-table";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import { Button } from "@/components/ui/button";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Product } from "@/types/inventory";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const axios = useAuthAxios();
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState("");

    const fetchProducts = async () => {
        axios.get("/products", { params: { page: currentPage, search: search } })
            .then((res) => {
                setProducts(res?.data?.data?.data);
                setTotalPages(res.data?.data?.last_page);
            })
            .catch((err) => {
                console.log(err);
            }); 
    };

    useEffect(() => {
        fetchProducts();
    }, [currentPage, search]);

    return (
        <div className="text-black">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">Products List</h1>

                <Button
                    onClick={() => setCreateModalOpen(true)}
                    className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
                >
                    <Plus className="h-4 w-4" /> Add Product
                </Button>
            </div>

            <ProductTable
                refetch={fetchProducts}
                products={products}
                search={search}
                setSearch={setSearch}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
            />

            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={
                    <img
                        src="https://img.icons8.com/?size=48&id=12143&format=png"
                        className="w-16"
                    />
                }
            >
                <ProductModalContents
                    handleClose={() => setCreateModalOpen(false)}
                    refetch={fetchProducts}
                />
            </SecondaryModal>
        </div>
    );
}