import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MdEdit,
  // MdContentCopy,
  MdDownload,
  MdArchive,
  MdSchedule,
  // MdSchedule,
} from "react-icons/md";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import logo from "../../assets/black-logo.png";
import { useEffect, useState } from "react";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import Loader from "@/components/ui/Loader";

interface Item {
  id: string;
  code: string;
  date: string;
  tag: string;
  name: string;
  price: string;
  customer: object;
  invoice: object;
  vehicle: {
    year_of_manufacture: number;
    engine_size: string;
  };
}

type Vehicle = {
  make: string;
  model: string;
  number_plate: string;
  chassis_number: string;
  year_of_manufacture: string;
  engine_size: string;
  fname: string;
  lname: string;
  email: string;
};

export interface QuotationResponse {
  id: number;
  team_id: string;
  customer_id: string;
  vehicle_id: string;
  service: string;
  description: string;
  duplicate: string;
  status: string;
  created_at: string;
  updated_at: string;

  customer: Customer;
  vehicle: Vehicle;
  invoice: Invoice;

  // product_summary: ProductSummary[];
  // service_summary: ServiceSummary[];
}

export interface Customer {
  id: number;
  fname: string;
  lname: string;
  mobile: string;
  email: string;
  invoice?: {
    vehicle?: {
      invoice_number?: string;
    };
  };
}

export interface Invoice {
  id: number;
  quotation_id: number | null;
  booking_id: string;
  invoice_number: string;
  subtotal: string;
}

export interface CommentType {
  id: number;
  sender_id: string;
  comment: string;
  created_at: string;
  sender: {
    id: number;
    name: string;
    email: string;
    avatar?: string | null;
  };
}

interface QuotationEditContentProps {
  item: Item | null;
  onClose?: () => void;
  onRefresh?: () => void;
  onEdit?: (item: Item) => void;
  tabName?: string;
}

export default function QuotationEditContent({
  item,
  onClose,
  onRefresh,
  onEdit,
  tabName,
}: QuotationEditContentProps) {
  const [summaryData, setSummaryData] = useState<QuotationResponse | null>(
    null,
  );
  const [vehiclesData, setVehiclesData] = useState<Vehicle | null>(null);
  const [customerData, setCustomerData] = useState<Customer | null>(null);

  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loadingComments, setLoadingComments] = useState(false);


  const axios = useAuthAxios();

  const handleMoveToBooking = async () => {
    try {
      const res = await axios.post(`/quotations/convert/booking/${item?.id}`);
      if (res.status === 200 || res.status === 201) {
        import("react-toastify").then(({ toast }) =>
          toast.success("Moved to booking successfully"),
        );
        if (onRefresh) onRefresh();
        if (onClose) onClose();
      }
    } catch (error) {
      console.error("Move to booking failed:", error);
    }
  };

  const handleArchive = async () => {
    try {
      const res = await axios.delete(`/quotations/${item?.id}`);
      if (res.status === 200 || res.status === 204) {
        import("react-toastify").then(({ toast }) =>
          toast.success("Archived successfully"),
        );
        if (onRefresh) onRefresh();
        if (onClose) onClose();
      }
    } catch (error) {
      console.error("Archive failed:", error);
    }
  };

  const handleShareEmail = async () => {
    try {
      const res = await axios.get(`/share-quotation/${item?.id}`);
      if (res.status === 200) {
        toast.success("Estimate shared successfully via e-mail");
      }
    } catch (error) {
      console.error("Share email failed:", error);
    }
  };

  const handleDownloadReceipt = async () => {
    try {
      const res = await axios.get(`/quotation/invoice/pdf/${item?.id}`, {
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
    } catch (error) {
      console.error("Download receipt failed:", error);
      toast.error("Failed to download receipt");
    }
  };

  const fetchSummaryData = async () => {
    axios
      .get(`/quotations/view/${item?.id}`)
      .then((res) => {
        setSummaryData(res?.data?.data);
        setVehiclesData(res?.data?.data?.vehicle);
        setCustomerData(res?.data?.data?.customer);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const fetchComments = async () => {
    try {
      setLoadingComments(true);
      const res = await axios.get(`/comments/quotation/${item?.id}`);
      if (res.data?.success || res.status === 200) {
        setComments(res.data?.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch comments", error);
    } finally {
      setLoadingComments(false);
    }
  };

  const handlePostComment = async () => {
    if (!newComment.trim()) return;
    try {
      const res = await axios.post(`/comments/quotation/${item?.id}`, {
        comment: newComment,
      });
      if (res.data?.success || res.status === 200 || res.status === 201) {
        toast.success("Comment posted successfully");
        setNewComment("");
        fetchComments();
      }
    } catch (error) {
      console.error("Failed to post comment", error);
    }
  };

  useEffect(() => {
    if (item?.id) {
      fetchSummaryData();
      fetchComments();
    }
  }, [item?.id]);

  return (
    <div>
      <div className="fixed top-0 w-full bg-white py-2 border-b border-(--border100) mb-4">
        <h3 className="text-sm font-semibold uppercase">{tabName || "QUOTATION"}</h3>
      </div>
      <div className="modal_wrapper rounded mt-8 p-4 sm:p-6 max-w-[95vw] sm:max-w-[650px] lg:min-w-full shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
        <div className="">
          {/* Header / Job Info */}
          <div className="border-b pb-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="text-sm font-medium text-gray-600">
                  JOB:{" "}
                  <span className="font-bold text-black">
                    #{summaryData?.id || "PGL89237"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge
                    variant="outline"
                    className="bg-red-100 text-red-800 border-red-300"
                  >
                    {vehiclesData?.number_plate ??
                      customerData?.invoice?.invoice_number ??
                      "—"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="bg-blue-100 text-blue-800 border-blue-300"
                  >
                    {item?.name?.split(" ")[0]}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="bg-green-100 text-green-800 border-green-300"
                  >
                    {item?.name?.split(" ").slice(1).join(" ") || "ACTROS"}
                  </Badge>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    className="hover:bg-primary text-primary bg-white hover:text-white border border-primary rounded"
                  >
                    Actions <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-72 scrollbar-hide rounded divide-y-[1px] divide-[var(--border100)] shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                >
                  <DropdownMenuItem className="cursor-pointer rounded-none hover:text-primary">
                    <FaWhatsapp className="mr-2 h-4 w-4 hover:text-primary" />
                    Share Estimate Via WhatsApp
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer rounded-none hover:text-primary"
                    onClick={handleShareEmail}
                  >
                    <FaEnvelope className="mr-2 h-4 w-4 hover:text-primary" />
                    Share Estimate Via E-Mail
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer rounded-none hover:text-primary"
                    onClick={() => {
                      if (onEdit && item) onEdit(item);
                    }}
                  >
                    <MdEdit className="mr-2 h-4 w-4 hover:text-primary" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer rounded-none hover:text-primary"
                    onClick={handleDownloadReceipt}
                  >
                    <MdDownload className="mr-2 h-4 w-4 hover:text-primary" />
                    Download Receipt
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer rounded-none hover:text-primary"
                    onClick={handleMoveToBooking}
                  >
                    <MdSchedule className="mr-2 h-4 w-4 hover:text-primary" />
                    Move to Booking
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer rounded-none hover:text-primary text-red-600 hover:text-red-700 focus:text-red-700"
                    onClick={handleArchive}
                  >
                    <MdArchive className="mr-2 h-4 w-4" />
                    Archive
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <Tabs defaultValue="estimate" className="overflow-hidden w-full">
            <TabsList className="border-b w-full justify-start rounded-none bg-transparent p-0 h-auto my-4">
              <TabsTrigger
                value="summary"
                className="rounded-none border-l-0 border-r-0 border-t-0 border-b-1 border-transparent data-[state=active]:border-b-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 cursor-pointer text-sm"
              >
                Summary
              </TabsTrigger>
              <TabsTrigger
                value="estimate"
                className="rounded-none border-l-0 border-r-0 border-t-0 border-b-1 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 cursor-pointer text-sm"
              >
                Estimate
              </TabsTrigger>
              <TabsTrigger
                value="comments"
                className="rounded-none border-l-0 border-r-0 border-t-0 border-b-1 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 cursor-pointer text-sm"
              >
                Comments
              </TabsTrigger>
            </TabsList>

            {/* Summary Tab */}
            <TabsContent value="summary" className="px-0">
              <div className="space-y-4">
                {/* Car Details */}
                <div className="border p-4 border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                  <h3 className="text-sm font-semibold mb-3">Car Details</h3>
                  <div className="border border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)] scrollbar-hide">
                    <Table className="w-full">
                      <TableBody>
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Make
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.vehicle?.make}
                          </TableCell>
                        </TableRow>

                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Model
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.vehicle?.model}
                          </TableCell>
                        </TableRow>

                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Registration No
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.vehicle?.chassis_number}
                          </TableCell>
                        </TableRow>

                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Year of Manufacture
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.vehicle?.year_of_manufacture}
                          </TableCell>
                        </TableRow>

                        <TableRow className="hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Engine Size
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.vehicle?.engine_size}
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* Services */}
                <div className="border p-4 border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                  <h3 className="text-sm font-semibold mb-3">Services</h3>
                  <div className="border border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)] scrollbar-hide">
                    <Table className="w-full">
                      <TableBody>
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 border-r border-gray-200">
                            <div className="text-[12px] font-medium text-gray-900">
                              {summaryData?.service}
                            </div>
                            <div className="text-[12px] text-gray-500 mt-0.5">
                              {summaryData?.description}
                            </div>
                          </TableCell>

                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900 text-right">
                            KSh {summaryData?.invoice?.total_amount}
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* Other Details */}
                <div className="border p-4 border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                  <h3 className="text-sm font-semibold mb-3">Others Details</h3>
                  <div className="border border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                    <Table className="w-full">
                      <TableBody>
                        {/* Booked By (Full Name) */}
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Booked By
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.team?.name}
                          </TableCell>
                        </TableRow>

                        {/* Company Name */}
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Company
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.customer?.company_name || "N/A"}
                          </TableCell>
                        </TableRow>

                        {/* Contact Details (Mobile & Email) */}
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Contact Info
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            <div>{summaryData?.customer?.mobile}</div>
                            <div className="text-gray-500 font-normal">
                              {summaryData?.customer?.email}
                            </div>
                          </TableCell>
                        </TableRow>

                        {/* Location (City & Country) */}
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Location
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {summaryData?.customer?.city},{" "}
                            {summaryData?.customer?.country}
                          </TableCell>
                        </TableRow>

                        {/* Tags / Classification */}
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Type & Tags
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900 uppercase">
                            <span className="text-primary">
                              {summaryData?.customer?.customer_type}
                            </span>
                            {summaryData?.customer?.tags?.length > 0 && (
                              <span className="ml-2 text-gray-400">
                                ({summaryData.customer.tags.join(", ")})
                              </span>
                            )}
                          </TableCell>
                        </TableRow>

                        {/* Created On */}
                        <TableRow className="hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                          <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                            Created on
                          </TableCell>
                          <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                            {(() => {
                              const d = new Date(
                                summaryData?.customer?.created_at,
                              );
                              return isNaN(d.getTime())
                                ? "N/A"
                                : `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getFullYear()).slice(-2)}`;
                            })()}
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Estimate Tab */}
            <TabsContent value="estimate" className="px-0">
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-6 border-b border-gray-200">
                  <div className="flex flex-col gap-2">
                    <div className="w-24 h-auto">
                      <img src={logo} alt="Company Logo" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900">
                        Power Governors Limited, PGL - HQ
                      </h2>
                      <p className="text-[13px] text-gray-600">
                        pacs@powergovernors.co.ke
                      </p>
                      <p className="text-[13px] text-gray-600">
                        0723-142692 or 0728-826247
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold">Billed to</p>
                      <p className="text-[12px] text-gray-600">
                        {summaryData?.customer?.company_name}
                      </p>
                      <p className="text-[12px] text-gray-600">
                        {summaryData?.customer?.email}
                      </p>
                      <p className="text-[12px] text-gray-600">
                        {summaryData?.customer?.mobile}
                      </p>
                      <p className="text-[12px] text-gray-600">
                        {summaryData?.customer?.fname}{" "}
                        {summaryData?.customer?.lname}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-base font-bold text-primary uppercase tracking-wide">
                      {summaryData?.payment_status}
                    </div>
                    <div className="text-sm font-medium mt-1">
                      {summaryData?.invoice?.invoice_number}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {(() => {
                        const d = new Date(summaryData?.created_at);
                        return isNaN(d.getTime())
                          ? "N/A"
                          : `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getFullYear()).slice(-2)}`;
                      })()}
                    </div>
                  </div>
                </div>

                <div className="border border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)] scrollbar-hide">
                  <Table className="w-full">
                    <TableHeader className="bg-gray-50">
                      <TableRow className="border-b border-gray-200">
                        <TableHead className="px-5 py-4 text-left text-[12px] font-medium text-gray-700">
                          Description
                        </TableHead>
                        <TableHead className="px-5 py-4 text-center text-[12px] font-medium text-gray-700 w-20">
                          Qty
                        </TableHead>
                        <TableHead className="px-5 py-4 text-right text-[12px] font-medium text-gray-700 w-28">
                          Price
                        </TableHead>
                        <TableHead className="px-5 py-4 text-right text-[12px] font-medium text-gray-700 w-32">
                          Total
                        </TableHead>
                      </TableRow>
                    </TableHeader>

                    <TableBody>
                      {[
                        ...(summaryData?.service_summary || []),
                        ...(summaryData?.product_summary || []),
                      ].map((item, index) => (
                        <TableRow
                          key={index}
                          className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors"
                        >
                          <TableCell className="px-5 py-4 border-r border-gray-200">
                            <div className="text-[12px] font-medium text-gray-900">
                              {item.product}
                            </div>
                            <div className="text-[12px] text-gray-500 mt-0.5">
                              {summaryData?.service}
                            </div>
                          </TableCell>

                          <TableCell className="px-5 py-4 text-center text-[12px] font-medium text-gray-900 border-r border-gray-200">
                            {item.quantity}
                          </TableCell>

                          <TableCell className="px-5 py-4 text-right text-[12px] font-medium text-gray-900 border-r border-gray-200">
                            KSh {Number(item.price).toFixed(2)}
                          </TableCell>

                          <TableCell className="px-5 py-4 text-right text-[12px] font-semibold text-gray-900">
                            KSh {Number(item.amount).toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))}

                      <TableRow>
                        <TableCell
                          colSpan={3}
                          className="px-5 py-2 text-right text-[12px] text-gray-700"
                        >
                          Subtotal
                        </TableCell>
                        <TableCell className="px-5 py-2 text-right text-[12px] font-medium">
                          KSh {summaryData?.invoice?.subtotal}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          colSpan={3}
                          className="px-5 py-2 text-right text-[12px] text-gray-700"
                        >
                          Service Fee
                        </TableCell>
                        <TableCell className="px-5 py-2 text-right text-[12px] font-medium">
                          KSh 0.00
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          colSpan={3}
                          className="px-5 py-2 text-right text-[12px] text-gray-700"
                        >
                          Discount
                        </TableCell>
                        <TableCell className="px-5 py-2 text-right text-[12px] font-medium">
                          KSh {summaryData?.invoice?.discount_amount}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          colSpan={3}
                          className="px-5 py-2 text-right text-[12px] text-gray-700"
                        >
                          VAT
                        </TableCell>
                        <TableCell className="px-5 py-2 text-right text-[12px] font-medium">
                          KSh {summaryData?.invoice?.vat_amount}
                        </TableCell>
                      </TableRow>

                      <TableRow className="border-t border-gray-200 bg-gray-50">
                        <TableCell
                          colSpan={3}
                          className="px-5 py-3 text-right text-[13px] font-semibold"
                        >
                          Total
                        </TableCell>
                        <TableCell className="px-5 py-3 text-right text-[13px] font-semibold text-green-700">
                          KSh {summaryData?.invoice?.total_amount}
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          colSpan={3}
                          className="px-5 py-2 text-right text-[12px] text-gray-700"
                        >
                          Paid
                        </TableCell>
                        <TableCell className="px-5 py-2 text-right text-[12px]">
                          KSh 0.00
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell
                          colSpan={3}
                          className="px-5 py-3 text-right text-[12px] font-semibold text-primary"
                        >
                          Balance
                        </TableCell>
                        <TableCell className="px-5 py-3 text-right text-[12px] font-semibold text-primary">
                          KSh {summaryData?.invoice?.total_amount}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                <div className="text-xs text-gray-500 text-center">
                  Thank you for your business | Power Governors Limited
                </div>
              </div>
            </TabsContent>

            {/* Comments Tab */}
            <TabsContent value="comments" className="">
              <div className="border rounded-md p-5">
                <h3 className="text-base font-semibold mb-4">Comments</h3>
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                  {loadingComments ? (
                    <div className="text-sm text-gray-500">
                      <Loader />
                    </div>
                  ) : comments.length > 0 ? (
                    comments.map((c) => (
                      <div key={c.id} className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {c.sender?.name?.substring(0, 2).toUpperCase() || "U"}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">
                            {c.sender?.name || "User"}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(c.created_at).toLocaleString()}
                          </div>
                          <p className="mt-1 text-sm text-gray-800">
                            {c.comment}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-sm text-gray-500">
                      No comments yet.
                    </div>
                  )}
                </div>

                <div className="mt-8 flex items-center gap-3 border-t pt-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                    ME
                  </div>
                  <div className="flex-1 relative">
                    <Input
                      placeholder="Leave a comment"
                      className="pr-12 py-4"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handlePostComment();
                      }}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      <button
                        className={`text-primary hover:text-primary ${
                          newComment.trim()
                            ? "cursor-pointer"
                            : "cursor-not-allowed opacity-50"
                        }`}
                        onClick={handlePostComment}
                        disabled={!newComment.trim()}
                      >
                        <span className="text-xl">➤</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
