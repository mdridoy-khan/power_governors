import SecondaryModal from '@/components/shared/secondary-modal/secondary-modal';
// import DealersTable from '@/components/dealers/dealers-table';
import CreateMarketModelContents from '@/components/marketplace/marketplace-model-contents/marketplace-model-contents';
import MarketPlaceTable from '@/components/marketplace/marketplace-table';
import { Button } from '@/components/ui/button';
import type { Market } from '@/types/market';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const dummyMarket: Market[] = [
    {
        id: '1',
        service: 'Rims and tyres',
        category: 'AUTO ACCESSORIES',
        createdOn: '2024-01-15',
    },
    {
        id: '2',
        service: 'Sound',
        category: 'AUTO ACCESSORIES',
        createdOn: '2024-01-18',
    },
    {
        id: '3',
        service: 'Not Sure?',
        category: 'AUTO ACCESSORIES',
        createdOn: '2024-01-20',
    },
    {
        id: '4',
        service: 'Minor Scratches and Dents',
        category: 'AUTO BODY REPAIRS',
        createdOn: '2024-02-05',
    },
    {
        id: '5',
        service: 'Major Scratches and Dents',
        category: 'AUTO BODY REPAIRS',
        createdOn: '2024-02-08',
    },
    {
        id: '6',
        service: 'Bumper repairs',
        category: 'AUTO BODY REPAIRS',
        createdOn: '2024-02-10',
    },
    {
        id: '7',
        service: 'Full Body painting/Respraying',
        category: 'AUTO BODY REPAIRS',
        createdOn: '2024-02-12',
    },
    {
        id: '8',
        service: 'Accident Repairs',
        category: 'AUTO BODY REPAIRS',
        createdOn: '2024-02-15',
    },
];
export default function MarketPlace() {
    const [tasks] = useState<Market[]>(dummyMarket);
    const [createModalOpen, setCreateModalOpen] = useState(false);

    return (
        <div className=" text-black">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <div className="flex flex-col">
                    <h1 className="text-base md:text-lg font-semibold">Marketplace</h1>
                    <p className="sm:text-sm">
                        Active jobs will appear on{' '}
                        <Link className="text-blue-600" to={'https://stmechanic.com.'}>
                            https://stmechanic.com.
                        </Link>{' '}
                        Your shop will get active bookings from new customers
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setCreateModalOpen(true)}
                        className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
                    >
                        <Plus className="h-4 w-4" /> Post a Job
                    </Button>
                </div>
            </div>

            <MarketPlaceTable technicians={tasks} />

            {/* create task modal */}
            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={
                    <img
                        src="https://img.icons8.com/?size=80&id=65006&format=png"
                        className="w-16"
                    />
                }
            >
                <CreateMarketModelContents handleClose={() => setCreateModalOpen(false)} />
            </SecondaryModal>
        </div>
    );
}
