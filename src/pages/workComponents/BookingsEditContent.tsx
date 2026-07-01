import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import config from "@/config";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MdEdit, MdDownload, MdArchive } from "react-icons/md";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { IoCloudDownloadOutline } from "react-icons/io5";
import { GrFormPrevious } from "react-icons/gr";
import { GrFormNext } from "react-icons/gr";
import { ChevronDown } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Heading from "@tiptap/extension-heading";
import logo from "../../assets/black-logo.png";
import TransparentPayment from "../../assets/avatar/2.png";
import PartsAccordion from "./PartsAccordion";
import { useForm, Controller } from "react-hook-form";
import { formatDateTime } from "@/utils/date";
import { toast } from "react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import { LuFileSpreadsheet } from "react-icons/lu";
import Loader from "@/components/ui/Loader";

interface Item {
  id: string;
  code: string;
  date: string;
  name: string;
  price: string;
}

type PaymentMethod =
  | "CASH"
  | "MPESA"
  | "BANK/CHEQUE/PDQ"
  | "OTHERS MOBILE WALLETS";

type Payment = {
  id: string;
  amount: number;
  transactionId?: string;
  method: PaymentMethod;
  date: string;
};

type PaymentForm = {
  amount: number;
  transaction_id?: string;
  payment_method: string;
  payment_status: string;
};

type PaymentApiResponse = {
  id: number;
  transaction_id: string;
  booking_id: string;
  amount: string;
  payment_method: string;
  payment_status: string;
  created_at: string;
  updated_at: string;
};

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

export interface BookingResponse {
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

  product_summary: ProductSummary[];
  service_summary: ServiceSummary[];
}

export interface Customer {
  id: number;
  fname: string;
  lname: string;
  mobile: string;
  email: string;
}

export interface Invoice {
  id: number;
  quotation_id: number | null;
  booking_id: string;
  invoice_number: string;
  subtotal: string;
}

export interface ProductSummary {
  id?: number;
  name?: string;
  quantity?: number;
  price?: string;
}

export interface ServiceSummary {
  id?: number;
  name?: string;
  price?: string;
}

type StatusType = "ok" | "attention" | "critical" | "good" | null;

type MPIFormData = {
  number_plate: string;
  make: string;
  model: string;
  year_of_manufacture: string;
  chassis_number: string;
  engine_size: string;
  mileage: string;
  fuel: string;

  installer: string;
  serial_number: string;

  installation_date: Date | null;
  inspection_date: Date | null;
  renewal_date: Date | null;

  oil_leak_status: StatusType;
  oil_leak_note: string;

  engine_noise_status: StatusType;
  engine_noise_note: string;

  mounting_status: StatusType;
  mounting_note: string;

  brake_pads_status: StatusType;
  brake_pads_note: string;

  brake_fluid_status: StatusType;
  brake_fluid_note: string;

  brake_lines_status: StatusType;
  brake_lines_note: string;

  light_oil_leak_status: StatusType;
  light_oil_leak_note: string | null;

  light_engine_noise_status: StatusType;
  light_engine_noise_note: string | null;

  light_mounting_status: StatusType;
  light_mounting_note: string | null;

  tireswheels_brake_pads_status: StatusType;
  tireswheels_brake_pads_note: string | null;

  tireswheels_brake_fluid_status: StatusType;
  tireswheels_brake_fluid_note: string | null;

  tireswheels_brake_lines_status: StatusType;
  tireswheels_brake_lines_note: string | null;
};

type JobCardData = {
  id: number;
  booking_id: string;
  technician: string;
  scope_of_work: string;
  created_at: string;
  updated_at: string;
  items: JobCardItem[];
};
type JobCardItem = {
  id: number;
  job_card_id: string;
  product: string;
  quantity: string;
  price: string;
  amount: string;
  created_at: string;
  updated_at: string;
};

interface JobCardFormData {
  technician: string;
  scope_of_work: string;
  items: { id: number; product: string; quantity: number }[];
}

type DocumentItem = {
  id: number;
  booking_id: string;
  documents: string[];
  created_at: string;
  updated_at: string;
};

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

export default function BookingsEditContent({
  item,
  onClose,
  onRefresh,
  onEdit,
  tabName,
}: {
  item: Item | null;
  onClose?: () => void;
  tabName?: string;
}) {
  const [date, setDate] = useState<Date>();
  const [showForm, setShowForm] = useState(false);
  // const [amount, setAmount] = useState<number | "">("");
  // const [transactionId, setTransactionId] = useState("");
  // const [method, setMethod] = useState<PaymentMethod | "">("");
  const [summaryData, setSummaryData] = useState<BookingResponse | null>(null);
  const [vehiclesData, setVehiclesData] = useState<Vehicle | null>(null);
  const [customerData, setCustomerData] = useState<Customer | null>(null);
  const axios = useAuthAxios();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [jobCardData, setJobCardData] = useState<JobCardData | null>(null);
  const [activeTab, setActiveTab] = useState("summary");
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState<boolean>(false);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);

  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loadingComments, setLoadingComments] = useState(false);

  // payment form
  const {
    handleSubmit,
    control,
    register,
    reset,
    formState: { isSubmitting },
  } = useForm<PaymentForm>({
    defaultValues: {
      payment_status: "paid",
    },
  });
  // MPI Inspection Form
  const mpiForm = useForm<MPIFormData>({
    defaultValues: {
      number_plate: "",
      make: "",
      model: "",
      year_of_manufacture: "",
      chassis_number: "",
      engine_size: "",
      mileage: "",
      fuel: "",

      installer: "",
      serial_number: "",

      installation_date: null,
      inspection_date: null,
      renewal_date: null,

      oil_leak_status: null,
      oil_leak_note: "",

      engine_noise_status: null,
      engine_noise_note: "",

      mounting_status: null,
      mounting_note: "",

      brake_pads_status: null,
      brake_pads_note: "",

      brake_fluid_status: null,
      brake_fluid_note: "",

      brake_lines_status: null,
      brake_lines_note: "",

      light_oil_leak_status: null,
      light_oil_leak_note: null,

      light_engine_noise_status: null,
      light_engine_noise_note: null,

      light_mounting_status: null,
      light_mounting_note: null,

      tireswheels_brake_pads_status: null,
      tireswheels_brake_pads_note: null,

      tireswheels_brake_fluid_status: null,
      tireswheels_brake_fluid_note: null,

      tireswheels_brake_lines_status: null,
      tireswheels_brake_lines_note: null,
    },
  });

  const {
    register: mpiRegister,
    control: mpiControl,
    handleSubmit: mpiHandleSubmit,
    reset: mpiReset,
    formState: { isSubmitting: isMpiSubmitting },
  } = mpiForm;

  // job card form
  const jobCardForm = useForm<JobCardFormData>({
    defaultValues: {
      technician: "",
      scope_of_work: "",
      items: [],
    },
  });
  const {
    register: jobCardRegister,
    control: jobCardControl,
    handleSubmit: jobCardHandleSubmit,
    reset: jobCardReset,
    setValue: jobCardSetValue,
    formState: { isSubmitting: isJobCardSubmitting },
  } = jobCardForm;

  // fetch mpi data
  useEffect(() => {
    if (!item?.id || activeTab !== "mpi") return;

    const fetchInspection = async () => {
      try {
        const res = await axios.get(`/inspactions/${item.id}`);

        // Safely access nested data with fallback
        const apiData = res?.data?.data ?? {};
        const vehicle = apiData.vehicle ?? {};
        const gov = vehicle.speed_govornors?.[0] ?? {};

        mpiReset({
          number_plate: vehicle.number_plate ?? "",
          make: vehicle.make ?? "",
          model: vehicle.model ?? "",
          year_of_manufacture: vehicle.year_of_manufacture ?? "",
          chassis_number: vehicle.chassis_number ?? "",
          engine_size: vehicle.engine_size ?? "",
          mileage: vehicle.mileage ?? "",
          fuel: vehicle.fuel ?? "",

          installer: gov.installer ?? "",
          serial_number: gov.serial_number ?? "",

          installation_date: gov.installation_date
            ? new Date(gov.installation_date)
            : null,
          inspection_date: gov.inspection_date
            ? new Date(gov.inspection_date)
            : null,
          renewal_date: gov.renewal_date ? new Date(gov.renewal_date) : null,

          oil_leak_status: apiData.oil_leak_status ?? null,
          oil_leak_note: apiData.oil_leak_note ?? "",

          engine_noise_status: apiData.engine_noise_status ?? null,
          engine_noise_note: apiData.engine_noise_note ?? "",

          mounting_status: apiData.mounting_status ?? null,
          mounting_note: apiData.mounting_note ?? "",

          brake_pads_status: apiData.brake_pads_status ?? null,
          brake_pads_note: apiData.brake_pads_note ?? "",

          brake_fluid_status: apiData.brake_fluid_status ?? null,
          brake_fluid_note: apiData.brake_fluid_note ?? "",

          brake_lines_status: apiData.brake_lines_status ?? null,
          brake_lines_note: apiData.brake_lines_note ?? "",

          light_oil_leak_status: apiData.light_oil_leak_status ?? null,
          light_oil_leak_note: apiData.light_oil_leak_note ?? null,

          light_engine_noise_status: apiData.light_engine_noise_status ?? null,
          light_engine_noise_note: apiData.light_engine_noise_note ?? null,

          light_mounting_status: apiData.light_mounting_status ?? null,
          light_mounting_note: apiData.light_mounting_note ?? null,

          tireswheels_brake_pads_status:
            apiData.tireswheels_brake_pads_status ?? null,
          tireswheels_brake_pads_note:
            apiData.tireswheels_brake_pads_note ?? null,

          tireswheels_brake_fluid_status:
            apiData.tireswheels_brake_fluid_status ?? null,
          tireswheels_brake_fluid_note:
            apiData.tireswheels_brake_fluid_note ?? null,

          tireswheels_brake_lines_status:
            apiData.tireswheels_brake_lines_status ?? null,
          tireswheels_brake_lines_note:
            apiData.tireswheels_brake_lines_note ?? null,
        });
      } catch (err) {
        toast.error("Could not load inspection data");
      }
    };

    fetchInspection();
  }, [item?.id, activeTab, mpiReset, axios]);

  // fetch summary data
  const fetchSummaryData = async () => {
    axios
      .get(`/bookings/view/${item?.id}`)
      .then((res) => {
        setSummaryData(res?.data?.data);
        setVehiclesData(res?.data?.data?.vehicle);
        setCustomerData(res?.data?.data?.customer);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchSummaryData();
  }, []);

  // fetch payments data
  const fetchPayments = async () => {
    try {
      const res = await axios.get(`/bookings/payment/${item?.id}`);

      const paymentsData = res?.data?.data;

      const formattedPayments: Payment[] = paymentsData.map(
        (p: PaymentApiResponse) => ({
          id: p.id.toString(),
          amount: Number(p.amount),
          transactionId: p.transaction_id,
          method: p.payment_method as PaymentMethod,
          date: new Date(p.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
        }),
      );

      setPayments(formattedPayments);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    if (item?.id) {
      fetchPayments();
    }
  }, [item?.id]);

  const fetchJobCard = async () => {
    if (!item?.id) return;
    try {
      const res = await axios.get(`/job-card/${item.id}`);
      setJobCardData(res?.data?.data);
    } catch (err) {
      console.log(err);
    }
  };

  // fetch job card data
  useEffect(() => {
    if (activeTab === "job card") {
      fetchJobCard();
    }
  }, [item?.id, activeTab]);

  const paidTotal = useMemo(
    () => payments.reduce((sum, p) => sum + p.amount, 0),
    [payments],
  );

  // Initialize editor with onUpdate
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Heading.configure({ levels: [1, 2, 3] }),
    ],
    content: jobCardData?.scope_of_work || "",
    onUpdate: ({ editor }) => {
      // Use setValue from useForm
      jobCardSetValue("scope_of_work", editor.getHTML(), {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
  });
  useEffect(() => {
    if (jobCardData && editor) {
      editor.commands.setContent(jobCardData.scope_of_work || "");
      jobCardReset({
        technician: jobCardData.technician || "",
        scope_of_work: jobCardData.scope_of_work || "",
        items:
          jobCardData.items?.map((item: any) => ({
            id: item.id,
            product: item.product,
            quantity: item.quantity,
            price: item.price,
            amount: item.amount,
          })) || [],
      });
    }
  }, [jobCardData, editor, jobCardReset]);

  if (!editor) return null;

  // FOR PAYMENT LOGIC
  const totalBill = 14000;

  const balance = totalBill - paidTotal;
  const isOverpaid = balance < 0;

  // payment method api integrate
  const onSubmit = async (data: PaymentForm) => {
    try {
      const res = await axios.post(`/bookings/payment/${item?.id}`, data);

      const payment = res?.data?.data;

      const newPayment: Payment = {
        id: payment.id.toString(),
        amount: Number(payment.amount),
        transactionId: payment.transaction_id,
        method: payment.payment_method,
        date: new Date(payment.created_at).toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      setPayments((prev) => [newPayment, ...prev]);
      toast.success("payment added successfully");
      await fetchPayments();
      reset();
      setShowForm(false);
    } catch (err) {
      console.log(err);
    }
  };

  // mpi inspection form submit
  const onSubmitInspection = async (formData: any) => {
    try {
      await axios.post(`/inspactions/${item?.id}`, formData);
      toast.success("Inspection updated successfully");
    } catch (error: any) {
      console.error("MPI submit error:", error);
      toast.error(
        error?.response?.data?.message || "Failed to save inspection",
      );
    }
  };

  const submitJobCard = async (formData: JobCardFormData) => {
    const scopeText = editor?.getText() || formData.scope_of_work;

    const mergedItems = formData.items.map((formItem) => {
      const existingItem =
        jobCardData?.items?.find((i: any) => i.id === formItem.id) || {};

      return {
        ...existingItem,
        ...formItem,
      };
    });

    try {
      const payload = {
        technician: formData.technician,
        scope_of_work: scopeText,
        items: mergedItems,
      };

      const res = await axios.post(`/job-card/${item?.id}`, payload);
      if (res.status === 200) {
        toast.success("Job Card updated successfully!");
        await fetchJobCard();
        if (onClose) onClose();
      }
    } catch (error: any) {
      console.error("Job Card submit error:", error);
      toast.error(
        error?.response?.data?.message || "Failed to update Job Card",
      );
    }
  };

  const handleDeleteBooking = async () => {
    try {
      const res = await axios.delete(`/bookings/${item?.id}`);
      if (res.status === 200 || res.status === 204) {
        import("react-toastify").then(({ toast }) =>
          toast.success("Archived successfull"),
        );
        if (onRefresh) onRefresh();
        if (onClose) onClose();
      }
    } catch (error) {
      console.error("Archive failed:", error);
    }
  };

    const handleDownloadReceipt = async () => {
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
      } catch (error) {
        console.error("Download receipt failed:", error);
        toast.error("Failed to download receipt");
      }
    };

  // handle file selection
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    const fileArray = Array.from(selectedFiles);
    setFiles((prev) => [...prev, ...fileArray]);
    
    // Reset input value so same file can be selected again if removed
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    const formData = new FormData();
    formData.append("booking_id", String(item?.id));

    files.forEach((file) => {
      formData.append("documents[]", file);
    });

    try {
      setUploading(true);
      await axios.post("/documents", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      fetchDocuments();
      toast.success("Documents uploaded successfully");
      setFiles([]); // Clear selected files after successful upload
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload documents");
    } finally {
      setUploading(false);
    }
  };

  // get documents data and display in documents tab
  const fetchDocuments = async () => {
    if (!item?.id) return;
    try {
      const res = await axios.get(`/documents/${item?.id}`);
      setDocuments(res?.data?.data || []);
    } catch (error) {
      console.error("Error fetching documents:", error);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [item?.id]);

  const allFiles = useMemo(() => {
    return documents.flatMap((doc) => doc.documents);
  }, [documents]);
  const BASE_URL = config.baseUrl;

  const fetchComments = async () => {
    try {
      setLoadingComments(true);
      const res = await axios.get(`/comments/booking/${item?.id}`);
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
      const res = await axios.post(`/comments/booking/${item?.id}`, {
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
        <h3 className="text-sm font-semibold uppercase">
          {tabName || "BOOKINGS"}
        </h3>
      </div>
      <div className="modal_wrapper mt-8 p-3! md:p-6 max-w-[95vw] sm:max-w-[650px] lg:min-w-full shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
        <div className="">
          {/* Header / Job Info */}
          <div className="pb-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="text-sm font-medium text-gray-600">
                  JOB:{" "}
                  <span className="font-bold text-black">
                    #{item?.id || "PGL89237"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge
                    variant="outline"
                    className="bg-red-100 text-red-800 border-red-300"
                  >
                    {item?.code || "KDG 113W"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="bg-blue-100 text-blue-800 border-blue-300"
                  >
                    {item?.name?.split(" ")[0] || "MERCEDES BENZ"}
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
                  <DropdownMenuItem className="cursor-pointer rounded-none hover:text-primary">
                    <FaEnvelope className="mr-2 h-4 w-4 hover:text-primary" />
                    Share Estimate Via E-Mail
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer rounded-none hover:text-primary">
                    <MdEdit className="mr-2 h-4 w-4 hover:text-primary" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleDownloadReceipt} className="cursor-pointer rounded-none hover:text-primary">
                    <MdDownload className="mr-2 h-4 w-4 hover:text-primary" />
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleDeleteBooking}
                    className="cursor-pointer rounded-none hover:text-primary"
                  >
                    <MdArchive className="mr-2 h-4 w-4 hover:text-primary" />
                    Archive
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="">
            <Tabs
              defaultValue="summary"
              value={activeTab}
              onValueChange={setActiveTab}
            >
              <TabsList className="border-b w-full justify-start rounded-none bg-transparent p-0 h-auto my-4 overflow-y-auto">
                {[
                  "summary",
                  "mpi",
                  "job card",
                  "invoice",
                  "payments",
                  "document",
                  "comments",
                ].map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    className="rounded-none border-l-0 border-r-0 border-t-0 border-b-1 border-transparent data-[state=active]:border-b-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 cursor-pointer text-sm"
                  >
                    {tab === "mpi"
                      ? "Multi Point Inspection (MPI)"
                      : tab.replace("-", " ")}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* SUMMARY */}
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
                              {vehiclesData?.make || "N/A"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Model
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {vehiclesData?.model || "N/A"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Registration No
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {vehiclesData?.number_plate || "N/A"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Year of Manufacture
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {vehiclesData?.year_of_manufacture || "N/A"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="hover:bg-blue-50/40 transition-colors">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Engine Size
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {vehiclesData?.engine_size || "N/A"}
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
                                {summaryData?.service || "N/A"}
                              </div>
                              <div className="text-[12px] text-gray-500 mt-0.5">
                                {summaryData?.description || "N/A"}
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
                    <h3 className="text-sm font-semibold mb-3">
                      Others Details
                    </h3>
                    <div className="border border-(--border100) rounded overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                      <Table className="w-full">
                        <TableBody>
                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Booked By
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {customerData?.fname || "N/A"}{" "}
                              {customerData?.lname || "N/A"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Created on
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {formatDateTime(summaryData?.created_at) || "N/A"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Status
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {summaryData?.status || "N/A"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Email
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {customerData?.email || "N/A"}
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* MPI */}
              <TabsContent value="mpi">
                <form onSubmit={mpiHandleSubmit(onSubmitInspection)}>
                  <Accordion
                    type="single"
                    collapsible
                    className="space-y-3 border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
                  >
                    {/* Vehicle Details */}
                    <AccordionItem value="vehicle">
                      <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                        Vehicle Details
                      </AccordionTrigger>
                      <AccordionContent className="mt-4 border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] mb-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">
                              Number Plate / Registration *
                            </label>
                            <Input
                              {...mpiRegister("number_plate")}
                              placeholder="e.g. KDR 389P"
                              className="mt-1"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Make *
                            </label>
                            <Controller
                              control={mpiControl}
                              name="make"
                              render={({ field }) => (
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                  required
                                >
                                  <SelectTrigger className="mt-1 w-full">
                                    <SelectValue placeholder="Select make" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="toyota">
                                      Toyota
                                    </SelectItem>
                                    <SelectItem value="nissan">
                                      Nissan
                                    </SelectItem>
                                    <SelectItem value="isuzu">Isuzu</SelectItem>
                                    <SelectItem value="mitsubishi">
                                      Mitsubishi
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              )}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Model *
                            </label>
                            <Controller
                              control={mpiControl}
                              name="model"
                              render={({ field }) => (
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                >
                                  <SelectTrigger className="mt-1 w-full">
                                    <SelectValue placeholder="Select model" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="corolla">
                                      Corolla
                                    </SelectItem>
                                    <SelectItem value="hilux">Hilux</SelectItem>
                                    <SelectItem value="navara">
                                      Navara
                                    </SelectItem>
                                    <SelectItem value="l200">L200</SelectItem>
                                  </SelectContent>
                                </Select>
                              )}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Year Of Manufacture *
                            </label>
                            <Input
                              {...mpiRegister("year_of_manufacture")}
                              placeholder="Enter Year"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              VIN / Chassis Number *
                            </label>
                            <Input
                              {...mpiRegister("chassis_number")}
                              placeholder="Number"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Engine Size *
                            </label>
                            <Input
                              {...mpiRegister("engine_size")}
                              placeholder="Engine Size"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Mileage *
                            </label>
                            <Input
                              type="number"
                              {...mpiRegister("mileage")}
                              placeholder="Mileage"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Fuel *
                            </label>
                            <Input
                              {...mpiRegister("fuel")}
                              placeholder="Fuel"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Speed Governor Installer *
                            </label>
                            <Input
                              {...mpiRegister("installer")}
                              placeholder="PGL CONTRO"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium">
                              Speed Governor Serial No *
                            </label>
                            <Input
                              {...mpiRegister("serial_number")}
                              placeholder="Serial Number"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1 block">
                              Installation Date *
                            </label>
                            <Controller
                              control={mpiControl}
                              name="installation_date"
                              render={({ field }) => (
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button
                                      variant="outline"
                                      className="w-full justify-between min-h-[44px] shadow-none"
                                    >
                                      {field.value
                                        ? format(new Date(field.value), "PPP")
                                        : "Pick a date"}
                                      <ChevronDownIcon />
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent className="w-auto p-0">
                                    <Calendar
                                      mode="single"
                                      selected={
                                        field.value
                                          ? new Date(field.value)
                                          : undefined
                                      }
                                      onSelect={(date) => field.onChange(date)}
                                    />
                                  </PopoverContent>
                                </Popover>
                              )}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1 block">
                              Inspection Date *
                            </label>
                            <Controller
                              control={mpiControl}
                              name="inspection_date"
                              render={({ field }) => (
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button
                                      variant="outline"
                                      className="w-full justify-between min-h-[44px] shadow-none"
                                    >
                                      {field.value
                                        ? format(new Date(field.value), "PPP")
                                        : "Pick a date"}
                                      <ChevronDownIcon />
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent className="w-auto p-0">
                                    <Calendar
                                      mode="single"
                                      selected={
                                        field.value
                                          ? new Date(field.value)
                                          : undefined
                                      }
                                      onSelect={(date) => field.onChange(date)}
                                    />
                                  </PopoverContent>
                                </Popover>
                              )}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-1 block">
                              Renewal Date *
                            </label>
                            <Controller
                              control={mpiControl}
                              name="renewal_date"
                              render={({ field }) => (
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button
                                      variant="outline"
                                      className="w-full justify-between min-h-[44px] shadow-none"
                                    >
                                      {field.value
                                        ? format(new Date(field.value), "PPP")
                                        : "Pick a date"}
                                      <ChevronDownIcon />
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent className="w-auto p-0">
                                    <Calendar
                                      mode="single"
                                      selected={
                                        field.value
                                          ? new Date(field.value)
                                          : undefined
                                      }
                                      onSelect={(date) => field.onChange(date)}
                                    />
                                  </PopoverContent>
                                </Popover>
                              )}
                            />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <h3 className="font-medium text-sm">
                      B. MULTI POINT INSPECTION (MPI)
                    </h3>
                    <p className="text-sm">
                      You can update your inspection template{" "}
                      <Link to="/settings" className="text-primary">
                        here
                      </Link>{" "}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <button className="text-[12px] py-1 px-3 bg-green-600 rounded text-white">
                        OKAY
                      </button>
                      <button className="text-[12px] py-1 px-3 bg-yellow-500 rounded text-white">
                        MAY NEED ATTENTION
                      </button>
                      <button className="text-[12px] py-1 px-3 bg-red-500 rounded text-white">
                        IMMEDIATE ATTENTION
                      </button>
                      <button className="text-[12px] py-1 px-3 bg-gray-500 rounded text-white">
                        NOT CHECKED
                      </button>
                    </div>
                    {/* General Checklist */}
                    <AccordionItem value="general">
                      <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                        General Checklist
                      </AccordionTrigger>
                      <AccordionContent className="border rounded p-4">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Item</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Notes</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {/* Oil Leak */}
                            <TableRow>
                              <TableCell>Oil Leak</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("oil_leak_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("oil_leak_note")}
                                />
                              </TableCell>
                            </TableRow>
                            {/* Light Oil Leak */}
                            <TableRow>
                              <TableCell>Light Oil Leak</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("light_oil_leak_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("light_oil_leak_note")}
                                />
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell>Light Oil Leak Status</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("light_oil_leak_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("light_oil_leak_note")}
                                />
                              </TableCell>
                            </TableRow>

                            <TableRow>
                              <TableCell>Engine Noise</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("engine_noise_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("engine_noise_note")}
                                />
                              </TableCell>
                            </TableRow>

                            <TableRow>
                              <TableCell>Light Engine Noise</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("light_engine_noise_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("light_engine_noise_note")}
                                />
                              </TableCell>
                            </TableRow>

                            <TableRow>
                              <TableCell>Mounting</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("mounting_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("mounting_note")}
                                />
                              </TableCell>
                            </TableRow>

                            <TableRow>
                              <TableCell>Light Mounting</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("light_mounting_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("light_mounting_note")}
                                />
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Brake Checklist */}
                    <AccordionItem value="brake">
                      <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                        Brake Checklist
                      </AccordionTrigger>
                      <AccordionContent className="border rounded p-4">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Item</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Notes</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {/* Brake Pads */}
                            <TableRow>
                              <TableCell>Brake Pads</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("brake_pads_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="good">Good</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("brake_pads_note")}
                                />
                              </TableCell>
                            </TableRow>

                            {/* Brake Fluid */}
                            <TableRow>
                              <TableCell>Brake Fluid</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("brake_fluid_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="good">Good</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("brake_fluid_note")}
                                />
                              </TableCell>
                            </TableRow>

                            {/* Brake Lines */}
                            <TableRow>
                              <TableCell>Brake Lines</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("brake_lines_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="good">Good</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("brake_lines_note")}
                                />
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Light Checklist */}
                    <AccordionItem value="light">
                      <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                        Light Checklist
                      </AccordionTrigger>
                      <AccordionContent className="border rounded p-4">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Item</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Notes</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {/* Light Oil Leak */}
                            <TableRow>
                              <TableCell>Light Oil Leak</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("light_oil_leak_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("light_oil_leak_note")}
                                />
                              </TableCell>
                            </TableRow>

                            {/* Light Engine Noise */}
                            <TableRow>
                              <TableCell>Light Engine Noise</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("light_engine_noise_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("light_engine_noise_note")}
                                />
                              </TableCell>
                            </TableRow>

                            {/* Light Mounting */}
                            <TableRow>
                              <TableCell>Light Mounting</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister("light_mounting_status")}
                                >
                                  <option value="">Select</option>
                                  <option value="ok">OK</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister("light_mounting_note")}
                                />
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Tires Wheels Checklist */}
                    <AccordionItem value="tireswheels">
                      <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                        Tires Wheels Checklist
                      </AccordionTrigger>
                      <AccordionContent className="border rounded p-4">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Item</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Notes</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {/* Tires & Wheels - Brake Pads */}
                            <TableRow>
                              <TableCell>Tires & Wheels Brake Pads</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister(
                                    "tireswheels_brake_pads_status",
                                  )}
                                >
                                  <option value="">Select</option>
                                  <option value="good">Good</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister(
                                    "tireswheels_brake_pads_note",
                                  )}
                                />
                              </TableCell>
                            </TableRow>

                            {/* Tires & Wheels - Brake Fluid */}
                            <TableRow>
                              <TableCell>Tires & Wheels Brake Fluid</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister(
                                    "tireswheels_brake_fluid_status",
                                  )}
                                >
                                  <option value="">Select</option>
                                  <option value="good">Good</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister(
                                    "tireswheels_brake_fluid_note",
                                  )}
                                />
                              </TableCell>
                            </TableRow>

                            {/* Tires & Wheels - Brake Lines */}
                            <TableRow>
                              <TableCell>Tires & Wheels Brake Lines</TableCell>
                              <TableCell>
                                <select
                                  className="border rounded px-2 py-1 w-full"
                                  {...mpiRegister(
                                    "tireswheels_brake_lines_status",
                                  )}
                                >
                                  <option value="">Select</option>
                                  <option value="good">Good</option>
                                  <option value="attention">Attention</option>
                                  <option value="critical">Critical</option>
                                </select>
                              </TableCell>
                              <TableCell>
                                <Input
                                  placeholder="Notes"
                                  {...mpiRegister(
                                    "tireswheels_brake_lines_note",
                                  )}
                                />
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <Button type="submit" className="mt-6 w-full">
                    Save Inspection
                  </Button>
                </form>
              </TabsContent>

              {/* JOB CARD */}
              <TabsContent value="job card">
                <form onSubmit={jobCardHandleSubmit(submitJobCard)}>
                  <Accordion type="single" collapsible className="space-y-3">
                    <div className="border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                      {/* Technician */}
                      <AccordionItem value="technician">
                        <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                          Technician
                        </AccordionTrigger>
                        <AccordionContent className="mb-4 border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                          <div className="grid gap-4">
                            <Input
                              defaultValue={
                                jobCardData?.technician || "Select Technician"
                              }
                              {...jobCardRegister("technician")}
                              placeholder="Select Technician"
                            ></Input>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Scope of Works */}
                      <AccordionItem value="scope-of-works">
                        <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                          Scope of Works
                        </AccordionTrigger>
                        <AccordionContent className="mb-4 border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                          <div className="border rounded-lg overflow-hidden">
                            {/* Toolbar */}
                            <div className="flex items-center gap-4 border-b px-3 py-2 text-sm bg-white overflow-y-auto">
                              {/* Heading */}
                              <select className="border rounded px-2 py-1 text-sm">
                                <option value="1">Heading 1</option>
                                <option value="2">Heading 2</option>
                                <option value="3">Heading 3</option>
                              </select>

                              <button
                                onClick={() =>
                                  editor.chain().focus().toggleBold().run()
                                }
                                className="editor-btn font-bold text-base"
                              >
                                B
                              </button>
                              <button
                                onClick={() =>
                                  editor.chain().focus().toggleItalic().run()
                                }
                                className="editor-btn italic text-base"
                              >
                                I
                              </button>
                              <button
                                onClick={() =>
                                  editor.chain().focus().toggleUnderline().run()
                                }
                                className="editor-btn underline text-base"
                              >
                                U
                              </button>
                            </div>

                            {/* Editor */}
                            <EditorContent
                              editor={editor}
                              className="min-h-[80px] w-[615px] focus:border-none outline-0 border-none p-4 text-base focus:outline-none"
                            />
                          </div>
                          <div className="flex items-center flex-wrap gap-2 mt-4">
                            <button className="py-1 px-2 rounded border border-primary text-sm text-primary flex items-center hover:text-white hover:bg-primary cursor-pointer">
                              <GrFormPrevious size={16} />
                              Save
                            </button>
                            <button className="py-1 px-2 rounded border border-primary text-sm text-primary flex items-center hover:text-white hover:bg-primary cursor-pointer">
                              Save & Continue <GrFormNext />
                            </button>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Parts */}
                      <AccordionItem value="parts">
                        <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                          Parts
                        </AccordionTrigger>
                        <AccordionContent className="border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                          <PartsAccordion control={jobCardControl} />
                          {/* <PartsAccordion items={jobCardData.items} /> */}
                        </AccordionContent>
                      </AccordionItem>
                    </div>
                  </Accordion>
                  <Button type="submit" className="mt-6 w-full">
                    Save Card
                  </Button>
                </form>
              </TabsContent>

              {/* INVOICE */}
              <TabsContent value="invoice">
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

              {/* PAYMENTS */}
              <TabsContent value="payments">
                <div className="shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-primary text-sm lg:text-lg font-medium">
                      Balance: Ksh {balance.toFixed(2)}
                      {isOverpaid && (
                        <span className="text-red-600 ml-2 text-sm">
                          {" "}
                          (Overpaid)
                        </span>
                      )}
                    </h3>

                    {balance <= 0 && payments.length > 0 && (
                      <span className="text-green-600 text-sm font-medium">
                        ✓ Fully Paid
                      </span>
                    )}
                  </div>

                  {showForm && (
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="border border-red-400 rounded p-4 mb-5 space-y-4"
                    >
                      {/* Amount */}
                      <div>
                        <label className="text-sm font-medium">
                          Amount Paid *
                        </label>
                        <Input
                          type="number"
                          step="0.01"
                          {...register("amount", { required: true })}
                          placeholder="0.00"
                        />
                      </div>

                      {/* Transaction ID */}
                      <div>
                        <label className="text-sm font-medium">
                          Transaction ID (Optional)
                        </label>
                        <Input {...register("transaction_id")} />
                      </div>

                      {/* Method */}
                      <div>
                        <label className="text-sm font-medium">
                          Paid Through *
                        </label>

                        <Controller
                          name="payment_method"
                          control={control}
                          rules={{ required: true }}
                          render={({ field }) => (
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select Method" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="cash">Cash</SelectItem>
                                <SelectItem value="mpesa">M-Pesa</SelectItem>
                                <SelectItem value="bank">
                                  Bank / Cheque / PDQ
                                </SelectItem>
                                <SelectItem value="wallet">
                                  Other Mobile Wallets
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        />
                      </div>

                      {/* Payment Status */}
                      <div>
                        <label className="text-sm font-medium">
                          Payment Status
                        </label>
                        <Select
                          defaultValue="paid"
                          onValueChange={(value) =>
                            (control._formValues.payment_status = value)
                          }
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="paid">Paid</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Adding..." : "Add Payment"}
                      </Button>
                    </form>
                  )}

                  <div className="flex items-center gap-3 flex-wrap">
                    <Button
                      onClick={() => setShowForm(true)}
                      disabled={balance <= 0}
                      variant={showForm ? "default" : "outline"}
                      className="rounded text-sm"
                    >
                      {showForm ? "Record Payment" : "Collect Payment"}
                    </Button>

                    <Button variant="outline" className="rounded text-sm">
                      <IoCloudDownloadOutline className="mr-1.5" />
                      Payment Details
                    </Button>
                  </div>

                  {/* Payment list */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-xs md:text-sm font-medium mb-2">
                      <span className="text-primary">PAID VIA</span>
                      <span className="text-primary">DATE</span>
                      <span className="text-primary">AMOUNT</span>
                    </div>

                    {payments.length === 0 ? (
                      <div className="flex flex-col items-center gap-4 mt-10 py-8">
                        <img
                          src={TransparentPayment}
                          alt="No payments"
                          className="w-28 opacity-70"
                        />
                        <p className="text-muted-foreground">
                          No payments recorded yet
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3 mt-2">
                        {payments.map((p) => (
                          <div
                            key={p.id}
                            className="flex justify-between items-center border-b pb-3 text-sm"
                          >
                            <div>
                              <p className="font-medium">{p.method}</p>
                              {p.transactionId && (
                                <p className="text-xs text-muted-foreground">
                                  {p.transactionId}
                                </p>
                              )}
                            </div>
                            <p className="text-muted-foreground">{p.date}</p>
                            <p className="font-medium">
                              KSh {p.amount.toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* DOCUMENTS */}
              <TabsContent value="document">
                <div className="space-y-6">
                  {/* Upload Area */}
                  <label
                    htmlFor="comment-files"
                    className="border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center gap-2 bg-gray-50 cursor-pointer hover:bg-gray-100 transition"
                  >
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-primary text-xl">
                      +
                    </div>

                    <h4 className="font-medium text-gray-900">Select files</h4>

                    <p className="text-sm text-gray-500">
                      Drop files{" "}
                      <span className="text-red-500 underline">browse</span>{" "}
                      through your machine
                    </p>

                    {/* Hidden Input */}
                    <input
                      id="comment-files"
                      type="file"
                      multiple
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </label>

                  {/* Selected Files Preview */}
                  {files.length > 0 && (
                    <div className="border rounded-xl p-4 bg-white space-y-3 shadow-sm">
                      <div className="flex items-center justify-between border-b pb-2">
                        <h4 className="text-sm font-semibold text-gray-700">
                          Selected Files ({files.length})
                        </h4>
                        <Button
                          onClick={handleUpload}
                          disabled={uploading}
                          size="sm"
                          className="h-8 px-4"
                        >
                          {uploading ? "Uploading..." : "Upload All"}
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[200px] overflow-y-auto pr-1 scrollbar-thin">
                        {files.map((file, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-2 bg-gray-50 rounded border text-sm group"
                          >
                            <div className="flex items-center gap-2 truncate">
                              <LuFileSpreadsheet color="#f04438" className="shrink-0" />
                              <div className="flex flex-col truncate">
                                <span className="truncate max-w-[150px] font-medium text-gray-700">
                                  {file.name}
                                </span>
                                <span className="text-[10px] text-gray-400">
                                  {(file.size / 1024).toFixed(1)} KB
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="text-gray-400 hover:text-red-500 transition-colors p-1"
                              title="Remove file"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* List / Gallery Tabs */}
                  <Tabs defaultValue="list">
                    <TabsList className="bg-transparent border-b rounded-none p-0">
                      <TabsTrigger
                        value="list"
                        className="rounded-none border-l-0 border-r-0 border-t-0 border-b-1 border-transparent data-[state=active]:border-b-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 cursor-pointer text-sm"
                      >
                        List
                      </TabsTrigger>
                      <TabsTrigger
                        value="gallery"
                        className="rounded-none border-l-0 border-r-0 border-t-0 border-b-1 border-transparent data-[state=active]:border-b-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent pb-3 cursor-pointer text-sm"
                      >
                        Gallery
                      </TabsTrigger>
                    </TabsList>

                    {/* List View */}
                    <TabsContent value="list">
                      {allFiles.length === 0 ? (
                        <div className="border rounded-xl min-h-[260px] flex flex-col items-center justify-center gap-4 text-center">
                          <div className="w-40 h-40 bg-gray-100 rounded-full" />
                          <p className="text-lg font-semibold tracking-wide">
                            No Documents Found
                          </p>
                        </div>
                      ) : (
                        <div className="border rounded-xl divide-y">
                          {allFiles.map((file, index) => {
                            const name = file.split("/").pop();

                            return (
                              <div
                                key={index}
                                className="flex items-center justify-between p-4 hover:bg-gray-50"
                              >
                                <div className="flex items-center gap-3">
                                  <LuFileSpreadsheet color="#f04438" />
                                  <span className="text-sm">{name}</span>
                                </div>

                                <a
                                  href={`${BASE_URL}${file}`}
                                  target="_blank"
                                  className="text-primary text-sm underline"
                                >
                                  View
                                </a>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </TabsContent>

                    {/* Gallery View */}
                    <TabsContent value="gallery">
                      {allFiles.length === 0 ? (
                        <div className="border rounded-xl min-h-[260px] flex items-center justify-center text-gray-500">
                          No files available
                        </div>
                      ) : (
                        <div className="grid grid-cols-4 gap-4 border rounded-xl p-4">
                          {allFiles.map((file, index) => {
                            const url = `${BASE_URL}${file}`;
                            const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(
                              file,
                            );

                            return (
                              <div
                                key={index}
                                className="border rounded-lg overflow-hidden bg-gray-50"
                              >
                                {isImage ? (
                                  <img
                                    src={url}
                                    alt="doc"
                                    className="w-full h-32 object-cover"
                                  />
                                ) : (
                                  <div className="h-32 flex items-center justify-center text-sm">
                                    <LuFileSpreadsheet  color="#f04438"/> PDF
                                  </div>
                                )}

                                <a
                                  href={url}
                                  target="_blank"
                                  className="block text-center text-xs py-2 border-t hover:bg-gray-100"
                                >
                                  Open
                                </a>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </div>
              </TabsContent>

              {/* COMMENTS */}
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
                            {c.sender?.name?.substring(0, 2).toUpperCase() ||
                              "U"}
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
    </div>
  );
}
