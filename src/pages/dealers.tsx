import SecondaryModal from '@/components/shared/secondary-modal/secondary-modal';
import DealersTable from '@/components/dealers/dealers-table';
import { Button } from '@/components/ui/button';
import type { Dealers } from '@/types/dealers';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import DealersModelContents from '@/components/dealers/dealers-model-contents/dealers-model-contents';
import useAuthAxios from '@/hooks/useAuthAxios';

export default function Dealers() {
    const [dealers, setDealers] = useState<Dealers[]>([]);
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const axios = useAuthAxios();

    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState("");

    const fetchDealers = async () => {
        axios
            .get("/dealers", { params: { page: currentPage, search: search } })
            .then((res) => {
                setDealers(res?.data?.data?.data);
                setTotalPages(res?.data?.data?.last_page);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        fetchDealers();
    }, [currentPage, search]);

    return (
        <div className=" text-black">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">Dealers List</h1>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setCreateModalOpen(true)}
                        className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
                    >
                        <Plus className="h-4 w-4" /> Add Dealer
                    </Button>
                </div>
            </div>

            <DealersTable
                refetch={fetchDealers}
                dealers={dealers}
                search={search}
                setSearch={setSearch}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
            />

            {/* create dealer modal */}
            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={
                    <img
                        src="https://img.icons8.com/?size=80&id=117342&format=png"
                        className="w-16"
                    />
                }
            >
                <DealersModelContents
                    handleClose={() => setCreateModalOpen(false)}
                    refetch={fetchDealers}
                />
            </SecondaryModal>
        </div>
    );
}