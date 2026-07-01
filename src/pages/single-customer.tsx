import EditCustomerInfoModalContents from "@/components/customer/customer-modal-contents/edit-customer-info-modal-contents";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import CommentBox from "@/components/single-customer/comment-box";
import VehicleTable from "@/components/single-customer/vehicle-table";
import { Button } from "@/components/ui/button";
import Loader from "@/components/ui/Loader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Vehicle } from "@/types/vehicle";
import { useEffect, useState } from "react";
import { MdEdit } from "react-icons/md";
import { useParams } from "react-router-dom";

// API response Customer type
interface Customer {
    id: number;
    fname: string;
    lname: string;
    city: string | null;
    email: string;
    mobile: string;
    company_name: string | null;
    country: string | null;
    customer_type: string;
    tags: string[];
    vehicles: Vehicle[];
}

const ProfileHeader = () => {
     const [editModalOpen, setEditModalOpen] = useState(false);
    const [customer, setCustomer] = useState<Customer | null>(null); 
    const [editId, setEditId] = useState<number | undefined>(undefined);
    const axios = useAuthAxios();
    const [loading, setLoading] = useState(false);
    const { id } = useParams();

    // fetch single customer details
    const fetchCustomer = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`/customers/${id}`);
            setCustomer(res?.data?.data);
            console.log("single customer", res.data.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomer();
    }, [id]);

    // handle edit
    const handleEditClick = (id: number) => {
        setEditId(id);
        setEditModalOpen(true);
    };

    const [activeTab, setActiveTab] = useState("summary");

    if (loading || !customer) return <Loader />;

    return (
        <div>
            <div className="bg-card rounded-t-sm border border-border overflow-hidden relative">
                <div className="h-2 bg-primary" />
                <div className="p-4 sm:p-6 flex flex-col md:flex-row gap-2 md:gap-6">
                    {/* Left sidebar: Avatar + Name */}
                    <div className="flex flex-col items-center flex-shrink-0 w-full md:w-auto">
                        <img
                            src="https://www.shutterstock.com/image-photo/close-head-shot-portrait-preppy-600nw-1433809418.jpg"
                            alt="Profile avatar"
                            className="w-32 h-32 rounded-full object-cover border-4 border-border shadow-[var(--shadow-elevated)] mb-4"
                        />
                        <h1 className="text-lg font-semibold text-card-foreground text-center">{customer.fname} {customer.lname}</h1>
                    </div>

                    {/* Right section: Contact info */}
                    <div className="flex-1 flex flex-col lg:justify-center lg:border-l">
                        <div className="flex flex-col-reverse lg:flex-row items-start sm:items-center justify-between gap-8 lg:gap-4 mb-6 pb-6 border-b border-border lg:pl-8">
                            <div>
                                <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Email</dt>
                                <dd className="text-sm font-medium text-card-foreground flex items-center gap-2">
                                    <span className="text-success">✓</span>
                                    {customer.email}
                                </dd>
                            </div>
                            <Button
                                size="sm"
                                variant="outline"
                                className="text-[13px] rounded font-medium h-[34px] border border-primary! text-primary hover:bg-primary hover:text-white absolute md:relative top-6 md:top-0 md:right-0 right-4"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setEditModalOpen(true);
                                    handleEditClick(customer.id);
                                }}
                            >
                                <MdEdit className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 lg:pl-8">
                            <div>
                                <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Mobile Phone</dt>
                                <dd className="text-sm text-card-foreground font-medium">{customer.mobile}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Country</dt>
                                <dd className="text-sm text-card-foreground font-medium">{customer.country || "-"}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">City/Region</dt>
                                <dd className="text-sm text-card-foreground font-medium">{customer.city || "-"}</dd>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full gap-0!">
                <div className="sticky top-0 bg-white border-x border-border pt-4 pb-6 pl-4">
                    <TabsList className="flex bg-white flex-wrap gap-4 rounded p-0 w-fit shadow-none!">
                        <TabsTrigger
                            value="summary"
                            className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary py-3 cursor-pointer !shadow-none"
                        >
                            Summary
                        </TabsTrigger>
                        <TabsTrigger
                            value="comments"
                            className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary py-3 cursor-pointer !shadow-none"
                        >
                            Comments
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="summary" className="px-0">
                    <VehicleTable vehicles={customer.vehicles || []} refetch={fetchCustomer} />
                </TabsContent>

                <TabsContent value="comments" className="px-0 border bg-white">
                    <CommentBox userId={id}/>
                </TabsContent>
            </Tabs>

            {/* Edit Modal */}
            <SecondaryModal
                isOpen={editModalOpen}
                setIsOpen={setEditModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=34028&format=png" className="w-16" />}
            >
                <EditCustomerInfoModalContents
              handleClose={() => setEditModalOpen(false)}
              refetch={fetchCustomer}
              editId={editId}
            />
            </SecondaryModal>
        </div>
    );
};

export default ProfileHeader;

