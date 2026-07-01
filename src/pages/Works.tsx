import React, { useEffect, useState } from "react";
import { format } from "date-fns";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import WorkflowHeader from "./workComponents/WorkflowHeader";
import WorkflowTabsList from "./workComponents/WorkflowTabsList";
import SearchControls from "./workComponents/SearchControls";
import ItemsTable from "./workComponents/ItemsTable";
import ItemPagination from "./workComponents/ItemPagination";
import QuotationEditContent from "./workComponents/QuotationEditContent";
import BookingsEditContent from "./workComponents/BookingsEditContent";
import PendingPaymentEditContent from "./workComponents/PendingPaymentEditContent";
import CompletedEditContent from "./workComponents/CompletedEditContent";
import PaidEditContent from "./workComponents/PaidEditContent";
import IctEditContent from "./workComponents/IctEditContent";
import ApprovedCreditEditContent from "./workComponents/ApprovedCreditEditContent";
import AddItemModal from "./workComponents/AddItemModal";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MdArchive,
  MdContentCopy,
  MdDownload,
  MdEdit,
  MdOpenInNew,
  MdSchedule,
} from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import QuotationEditModal from "./workComponents/QuotationEditModal";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import { BookmarkCheck, CircleX } from "lucide-react";

export interface Item {
  id: string;
  code: string;
  date: string;
  tag: string;
  name: string;
  price: string;
  customer: object;
  invoice: object;
  vehicle: object;
}

const TAB_NAMES = [
  "Quotation",
  "Bookings",
  "Pending Payment",
  "Paid",
  "Approved Credit",
  "Ict",
  "Completed",
] as const;

type TabName = (typeof TAB_NAMES)[number];

const TAB_ENDPOINTS: Record<TabName, string> = {
  Quotation: "/quotations",
  Bookings: "/bookings",
  "Pending Payment": "/pending-payments",
  Paid: "/paid-payments",
  "Approved Credit": "/approved-payments",
  Ict: "/ict-payments",
  Completed: "/complete-payments",
};

const mapApiItemToItem = (raw: any, tabName: TabName): Item => {
  const formatPrice = (amount: string | number | null | undefined) =>
    amount
      ? `KSh ${parseFloat(String(amount)).toLocaleString("en-KE", { minimumFractionDigits: 2 })}`
      : "KSh 0.00";

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return "—";
    try {
      return format(new Date(dateStr), "MMM d, yyyy");
    } catch {
      return dateStr;
    }
  };

  const customerName = raw.customer
    ? raw.customer.customer_type === "company" && raw.customer.company_name
      ? raw.customer.company_name
      : `${raw.customer.fname ?? ""} ${raw.customer.lname ?? ""}`.trim()
    : "—";

  const vehiclePart = raw.vehicle
    ? `${raw.vehicle.make ?? ""} ${raw.vehicle.model ?? ""}`.trim()
    : "";

  switch (tabName) {
    case "Bookings":
    case "Pending Payment":
    case "Paid":
    case "Approved Credit":
    case "Ict":
    case "Completed":
      return {
        id: String(raw.id),
        code: raw.vehicle?.number_plate ?? raw.invoice?.invoice_number ?? "—",
        date: formatDate(raw.created_at),
        tag:
          raw.service?.toLowerCase().replace(/\s+/g, "_") ??
          tabName.toLowerCase().replace(/\s+/g, "_"),
        name: vehiclePart ? `${customerName} — ${vehiclePart}` : customerName,
        price: formatPrice(raw.invoice?.total_amount),
        customer: raw.customer,
        invoice: raw.invoice,
        vehicle: raw.vehicle,
      };

    case "Quotation":
      return {
        id: String(raw.id),
        code: raw.vehicle?.number_plate ?? raw.code ?? "—",
        date: formatDate(raw.created_at),
        tag: raw.service?.toLowerCase().replace(/\s+/g, "_") ?? "quotation",
        name: vehiclePart ? `${customerName} — ${vehiclePart}` : customerName,
        price: formatPrice(raw.total_amount ?? raw.invoice?.total_amount),
        customer: raw.customer,
        invoice: raw.invoice,
        vehicle: raw.vehicle,
      };

    default:
      return {
        id: String(raw.id ?? Math.random()),
        code: raw.code ?? raw.number_plate ?? "—",
        date: formatDate(raw.created_at ?? raw.date),
        tag: raw.tag ?? "item",
        name: raw.name ?? customerName,
        price: formatPrice(raw.total_amount ?? raw.price),
        customer: raw.customer,
        invoice: raw.invoice,
        vehicle: raw.vehicle,
      };
  }
};

interface TabPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

const initialPagination = (): Record<TabName, TabPagination> =>
  TAB_NAMES.reduce(
    (acc, name) => ({
      ...acc,
      [name]: { currentPage: 1, totalPages: 1, totalItems: 0 },
    }),
    {} as Record<TabName, TabPagination>,
  );

// ─── Component ────

export default function Works() {
  const axios = useAuthAxios();

  const [activeTab, setActiveTab] = useState<TabName>("Quotation");
  const [viewMode, setViewMode] = useState<"list" | "card">("list");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Per-tab data
  const [tabData, setTabData] = useState<Record<TabName, Item[]>>(
    TAB_NAMES.reduce(
      (acc, name) => ({ ...acc, [name]: [] }),
      {} as Record<TabName, Item[]>,
    ),
  );

  // Per-tab loading
  const [tabLoading, setTabLoading] = useState<Record<TabName, boolean>>(
    TAB_NAMES.reduce(
      (acc, name) => ({ ...acc, [name]: false }),
      {} as Record<TabName, boolean>,
    ),
  );

  // Per-tab search
  const [searchQueries, setSearchQueries] = useState<Record<TabName, string>>(
    TAB_NAMES.reduce(
      (acc, name) => ({ ...acc, [name]: "" }),
      {} as Record<TabName, string>,
    ),
  );

  // Per-tab pagination
  const [tabPagination, setTabPagination] =
    useState<Record<TabName, TabPagination>>(initialPagination());

  // Modals
  const [openModals, setOpenModals] = useState<Record<string, boolean>>(
    TAB_NAMES.reduce((acc, name) => ({ ...acc, [name]: false }), {}),
  );
  const [selectedItems, setSelectedItems] = useState<
    Record<string, Item | null>
  >(TAB_NAMES.reduce((acc, name) => ({ ...acc, [name]: null }), {}));
  const [editModal, setEditModal] = useState<{
    open: boolean;
    type: "Quotation" | "Bookings" | null;
    item: Item | null;
  }>({ open: false, type: null, item: null });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addTab, setAddTab] = useState<string | null>(null);
  const [newItemForm, setNewItemForm] = useState<Partial<Item>>({
    code: "",
    date: format(new Date(), "MMM d, yyyy"),
    tag: "",
    name: "",
    price: "",
  });

  const fetchTabData = (tabName: TabName) => {
    const endpoint = TAB_ENDPOINTS[tabName];
    const page = tabPagination[tabName].currentPage;
    const search = searchQueries[tabName];

    setTabLoading((prev) => ({ ...prev, [tabName]: true }));

    axios
      .get(endpoint, { params: { page, search, _t: Date.now() } })
      .then((res) => {
        const rawList: unknown[] =
          res?.data?.data?.data ?? res?.data?.data ?? res?.data ?? [];

        const mapped = (rawList as Record<string, unknown>[]).map((raw) =>
          mapApiItemToItem(raw, tabName),
        );

        setTabData((prev) => ({ ...prev, [tabName]: mapped }));
        setTabPagination((prev) => ({
          ...prev,
          [tabName]: {
            ...prev[tabName],
            totalPages: res?.data?.data?.last_page ?? 1,
            totalItems: res?.data?.data?.total ?? mapped.length,
          },
        }));
      })
      .catch((err) => console.error(`[Works] fetch "${tabName}" error:`, err))
      .finally(() => setTabLoading((prev) => ({ ...prev, [tabName]: false })));
  };

  useEffect(() => {
    fetchTabData(activeTab);
  }, [
    activeTab,
    tabPagination[activeTab].currentPage,
    searchQueries[activeTab],
    refreshTrigger,
  ]);

  // Fetch initial counts/data for all other tabs on mount silently
  useEffect(() => {
    TAB_NAMES.forEach((tab) => {
      if (tab !== "Quotation") {
        fetchTabData(tab);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reset page to 1 when search changes
  useEffect(() => {
    setTabPagination((prev) => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], currentPage: 1 },
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQueries[activeTab]]);

  // ─── Helpers ──────

  const getFilteredItems = (tabName: TabName): Item[] => {
    const query = (searchQueries[tabName] ?? "").toLowerCase();
    if (!query) return tabData[tabName];
    return tabData[tabName].filter(
      (item) =>
        item.code.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query),
    );
  };

  const openEditModal = (tabName: string, item: Item) => {
    setSelectedItems((prev) => ({ ...prev, [tabName]: item }));
    setOpenModals((prev) => ({ ...prev, [tabName]: true }));
  };

  const handleDuplicateQuotation = async (item: Item) => {
    try {
      const res = await axios.post(`/quotations/duplicate/${item.id}`);
      if (res.status) toast.success("Duplicate Successfully");

      fetchTabData("Quotation");
    } catch (error) {
      console.error("Duplicate failed:", error);
    }
  };

  const handleConvertBooking = async (item: Item) => {
    try {
      const res = await axios.post(`/quotations/convert/booking/${item.id}`);
      if (res.status) toast.success("Convert to booking successfully");

      fetchTabData("Quotation");
    } catch (error) {
      console.error("Duplicate failed:", error);
    }
  };

  const handleDownloadReceipt = async (item: Item) => {
    try {
      const res = await axios.get(`/booking/invoice/pdf/${item?.id}`, {
        responseType: "blob",
      });

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `receipt-${item?.id}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
      toast.success("Receipt downloaded successfully");
      fetchTabData(activeTab);
    } catch (error) {
      console.error("Download receipt failed:", error);
      toast.error("Failed to download receipt");
    }
  };

  const handleManualVerification = async (item: Item) => {
    try {
      const res = await axios.post(`/manual-verification/${item.id}`);
      if (res.status) toast.success("Manual verification successfully");

      fetchTabData(activeTab);
    } catch (error) {
      console.error("verification failed:", error);
    }
  };

  const handleMoveToIct = async (item: Item) => {
    try {
      const res = await axios.post(`/move-ict/${item.id}`);
      if (res.status) toast.success("Move to Ict successfully");

      fetchTabData(activeTab);
    } catch (error) {
      console.error("move failed:", error);
    }
  };

  const handleClear = async (item: Item) => {
    try {
      const res = await axios.post(`/clear-payment/${item.id}`);
      if (res.status) toast.success("Pending Payment clear successfully");

      fetchTabData(activeTab);
    } catch (error) {
      console.error("Clear failed:", error);
    }
  };

  const handleMarkComplete = async (item: Item) => {
    try {
      const res = await axios.post(`/complete-payment/${item.id}`);
      if (res.status) toast.success("Mark as completed successfully");

      fetchTabData(activeTab);
    } catch (error) {
      console.error("mark failed:", error);
    }
  };

  const handleOpenEditModal = (tabName: "Quotation" | "Bookings", item: Item) =>
    setEditModal({ open: true, type: tabName, item });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchQueries((prev) => ({ ...prev, [activeTab]: e.target.value }));

  const handleReset = () =>
    setSearchQueries((prev) => ({ ...prev, [activeTab]: "" }));

  const handleAddClick = () => {
    setAddTab(activeTab);
    setIsAddModalOpen(true);
    setNewItemForm({
      code: "",
      date: format(new Date(), "MMM d, yyyy"),
      tag: "",
      name: "",
      price: "",
    });
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewItemForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePageChange = (tabName: TabName, page: number) =>
    setTabPagination((prev) => ({
      ...prev,
      [tabName]: { ...prev[tabName], currentPage: page },
    }));

  const getEditContent = (tabName: string, item: Item | null) => {
    switch (tabName) {
      case "Quotation":
        return (
          <QuotationEditContent
            tabName={tabName}
            item={item}
            onClose={() =>
              setOpenModals((prev) => ({ ...prev, [tabName]: false }))
            }
            onRefresh={() => fetchTabData(tabName as TabName)}
            onEdit={(editItem: Item) => {
              setOpenModals((prev) => ({ ...prev, [tabName]: false }));
              handleOpenEditModal("Quotation", editItem);
            }}
          />
        );
      case "Bookings":
        return (
          <BookingsEditContent
            tabName={tabName}
            item={item}
            onClose={() =>
              setOpenModals((prev) => ({ ...prev, [tabName]: false }))
            }
            onRefresh={() => fetchTabData(tabName as TabName)}
            onEdit={(editItem: Item) => {
              setOpenModals((prev) => ({ ...prev, [tabName]: false }));
              handleOpenEditModal("Quotation", editItem);
            }}
          />
        );
      case "Pending Payment":
        return (
          <BookingsEditContent
            tabName={tabName}
            item={item}
            onClose={() =>
              setOpenModals((prev) => ({ ...prev, [tabName]: false }))
            }
            onRefresh={() => fetchTabData(tabName as TabName)}
            onEdit={(editItem: Item) => {
              setOpenModals((prev) => ({ ...prev, [tabName]: false }));
              handleOpenEditModal("Quotation", editItem);
            }}
          />
        );
      case "Paid":
        return (
          <BookingsEditContent
            tabName={tabName}
            item={item}
            onClose={() =>
              setOpenModals((prev) => ({ ...prev, [tabName]: false }))
            }
            onRefresh={() => fetchTabData(tabName as TabName)}
            onEdit={(editItem: Item) => {
              setOpenModals((prev) => ({ ...prev, [tabName]: false }));
              handleOpenEditModal("Quotation", editItem);
            }}
          />
        );
      case "Approved Credit":
        return (
          <BookingsEditContent
            tabName={tabName}
            item={item}
            onClose={() =>
              setOpenModals((prev) => ({ ...prev, [tabName]: false }))
            }
            onRefresh={() => fetchTabData(tabName as TabName)}
            onEdit={(editItem: Item) => {
              setOpenModals((prev) => ({ ...prev, [tabName]: false }));
              handleOpenEditModal("Quotation", editItem);
            }}
          />
        );
      case "Ict":
        return (
          <BookingsEditContent
            tabName={tabName}
            item={item}
            onClose={() =>
              setOpenModals((prev) => ({ ...prev, [tabName]: false }))
            }
            onRefresh={() => fetchTabData(tabName as TabName)}
            onEdit={(editItem: Item) => {
              setOpenModals((prev) => ({ ...prev, [tabName]: false }));
              handleOpenEditModal("Quotation", editItem);
            }}
          />
        );
      case "Completed":
        return (
          <BookingsEditContent
            tabName={tabName}
            item={item}
            onClose={() =>
              setOpenModals((prev) => ({ ...prev, [tabName]: false }))
            }
            onRefresh={() => fetchTabData(tabName as TabName)}
            onEdit={(editItem: Item) => {
              setOpenModals((prev) => ({ ...prev, [tabName]: false }));
              handleOpenEditModal("Quotation", editItem);
            }}
          />
        );
      default:
        return <div>Default Content for {tabName}</div>;
    }
  };

  const getActionsByTab = (tabName: string) => {
    switch (tabName) {
      case "Quotation":
        return [
          {
            label: "Open",
            icon: <MdOpenInNew />,
            onClick: (item: Item) => openEditModal(tabName, item),
          },
          {
            label: "Convert to Booking",
            icon: <MdSchedule />,
            onClick: (item: Item) => handleConvertBooking(item),
          },
          {
            label: "Edit",
            icon: <MdEdit />,
            onClick: (item: Item) => handleOpenEditModal("Quotation", item),
          },
          {
            label: "Duplicate",
            icon: <MdContentCopy />,
            onClick: (item: Item) => handleDuplicateQuotation(item),
          },
        ];
      case "Bookings":
        return [
          {
            label: "Open",
            icon: <MdOpenInNew />,
            onClick: (item: Item) => openEditModal(tabName, item),
          },
          { label: "Download Receipt", icon: <MdArchive /> },
          {
            label: "Edit",
            icon: <MdEdit />,
            onClick: (item: Item) => handleOpenEditModal("Bookings", item),
          },
          { label: "Share via WhatsApp", icon: <FaWhatsapp /> },
        ];
      case "Pending Payment":
        return [
          {
            label: "Open",
            icon: <MdOpenInNew />,
            onClick: (item: Item) => openEditModal(tabName, item),
          },
          {
            label: "Download Receipt",
            icon: <MdArchive />,
            onClick: (item: Item) => handleDownloadReceipt(item),
          },
          {
            label: "Manual Verification",
            icon: <MdSchedule />,
            onClick: (item: Item) => handleManualVerification(item),
          },
          { label: "Share via WhatsApp", icon: <FaWhatsapp /> },
        ];
      case "Paid":
        return [
          {
            label: "Open",
            icon: <MdOpenInNew />,
            onClick: (item: Item) => openEditModal(tabName, item),
          },
          {
            label: "Download Receipt",
            icon: <MdArchive />,
            onClick: (item: Item) => handleDownloadReceipt(item),
          },
          {
            label: "Move To Ict",
            icon: <MdSchedule />,
            onClick: (item: Item) => handleMoveToIct(item),
          },
          { label: "Share via WhatsApp", icon: <FaWhatsapp /> },
        ];
      case "Approved Credit":
        return [
          {
            label: "Open",
            icon: <MdOpenInNew />,
            onClick: (item: Item) => openEditModal(tabName, item),
          },
          {
            label: "Clear Approved Credit",
            icon: <CircleX />,
            onClick: (item: Item) => handleClear(item),
          },
          {
            label: "Download Receipt",
            icon: <MdArchive />,
            onClick: (item: Item) => handleDownloadReceipt(item),
          },
          { label: "Share via WhatsApp", icon: <FaWhatsapp /> },
        ];
      case "Ict":
        return [
          {
            label: "Open",
            icon: <MdOpenInNew />,
            onClick: (item: Item) => openEditModal(tabName, item),
          },
          {
            label: "Mark as Completed",
            icon: <BookmarkCheck />,
            onClick: (item: Item) => handleMarkComplete(item),
          },
          {
            label: "Download Receipt",
            icon: <MdArchive />,
            onClick: (item: Item) => handleDownloadReceipt(item),
          },
          { label: "Share via WhatsApp", icon: <FaWhatsapp /> },
        ];
      case "Completed":
        return [
          {
            label: "Open",
            icon: <MdOpenInNew />,
            onClick: (item: Item) => openEditModal(tabName, item),
          },
          {
            label: "Download Report",
            icon: <MdDownload />,
            onClick: (item: Item) => handleDownloadReceipt(item),
          },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="container mx-auto mt-6 md:mt-0">
      <h1 className="text-xl mb-6 font-medium">Works</h1>

      <WorkflowHeader
        activeTab={activeTab}
        onAddClick={handleAddClick}
        viewMode={viewMode}
        onToggleView={() =>
          setViewMode((prev) => (prev === "list" ? "card" : "list"))
        }
      />

      <div className="bg-white border border-[var(--border100)] shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
        <Tabs
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as TabName)}
          className="w-full"
        >
          <WorkflowTabsList
            tabs={TAB_NAMES.map((name) => ({
              name,
              count: tabPagination[name].totalItems,
            }))}
          />

          <SearchControls
            searchValue={searchQueries[activeTab]}
            onSearchChange={handleSearchChange}
            onReset={handleReset}
          />

          {TAB_NAMES.map((tabName) => (
            <TabsContent key={tabName} value={tabName} className="mt-0">
              <Card className="border-0 shadow-none p-0 m-0">
                <div className="w-full overflow-x-scroll scrollbar-hide">
                  <ItemsTable
                    items={getFilteredItems(tabName)}
                    onItemClick={(item) => openEditModal(tabName, item)}
                    viewMode={viewMode}
                    actions={getActionsByTab(tabName)}
                    loading={tabLoading[tabName]}
                  />
                </div>

                <ItemPagination
                  currentPage={tabPagination[tabName].currentPage}
                  totalPages={tabPagination[tabName].totalPages}
                  onPageChange={(page) => handlePageChange(tabName, page)}
                />
              </Card>

              {/* View / Open dialog */}
              <Dialog
                open={openModals[tabName]}
                onOpenChange={(open) =>
                  setOpenModals((prev) => ({ ...prev, [tabName]: open }))
                }
              >
                <DialogContent className="all_modal modal_wrapper flex flex-col max-h-[90vh] shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
                  <div className="flex-1 overflow-y-auto pr-0 scrollbar-hide">
                    {getEditContent(tabName, selectedItems[tabName])}
                  </div>
                  <div className="flex justify-end gap-3 pt-5 border-t border-(--border100) bg-white mt-auto">
                    <Button
                      variant="outline"
                      className="rounded"
                      onClick={() =>
                        setOpenModals((prev) => ({ ...prev, [tabName]: false }))
                      }
                    >
                      Cancel
                    </Button>
                    {/* <Button
                      onClick={() =>
                        setOpenModals((prev) => ({ ...prev, [tabName]: false }))
                      }
                      className="bg-primary hover:bg-primary rounded"
                    >
                      Save
                    </Button> */}
                  </div>
                </DialogContent>
              </Dialog>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <AddItemModal
        isOpen={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        addTab={addTab}
        onSave={(data) => {
          setTabPagination((prev) => ({
            ...prev,
            [activeTab]: { ...prev[activeTab], currentPage: 1 },
          }));

          setTabLoading((prev) => ({ ...prev, [activeTab]: true }));
          setTimeout(() => setRefreshTrigger((prev) => prev + 1), 1000);
        }}
      />

      <QuotationEditModal
        open={editModal.open}
        onOpenChange={(open) => setEditModal((prev) => ({ ...prev, open }))}
        type={editModal.type}
        item={editModal.item}
        items={tabData[activeTab]}
        mode="edit"
        onSave={(updatedData) => {
          setEditModal({ open: false, type: null, item: null });

          setTabLoading((prev) => ({ ...prev, [activeTab]: true }));
          setTimeout(() => setRefreshTrigger((prev) => prev + 1), 1000);
        }}
      />
    </div>
  );
}
