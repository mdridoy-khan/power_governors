import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MdEdit,
  // MdContentCopy,
  MdDownload,
  MdArchive,
  // MdSchedule,
} from "react-icons/md";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { IoCloudDownloadOutline } from "react-icons/io5";
import { GrFormPrevious } from "react-icons/gr";
import { GrFormNext } from "react-icons/gr";
import { ChevronDown } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Heading from "@tiptap/extension-heading";
import logo from "../../assets/black-logo.png";
import TransparentPayment from "../../assets/avatar/2.png";
import PartsAccordion from "./PartsAccordion";

const mpiSections = [
  {
    title: "BRAKESSUSPENSIONSTEERING",
    items: ["Oil Leak", "Engine Noise", "Mountings"],
  },
  {
    title: "GENERAL",
    items: ["Brake Pads", "Brake Fluid", "Brake Lines"],
  },
  {
    title: "LIGHTSELECTRICALCONTROLS",
    items: ["Oil Leak", "Engine Noise", "Mountings"],
  },
  {
    title: "TIRESWHEELS",
    items: ["Brake Pads", "Brake Fluid", "Brake Lines"],
  },
];

interface Item {
  id: string;
  code: string;
  date: string;
  tag: string;
  name: string;
  price: string;
}

interface PendingPaymentEditContentProps {
  item: Item | null;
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

export default function PendingPaymentEditContent({
  item,
  tabName
}: {
  item: Item | null;
  tabName?: string;
}) {
  const [date, setDate] = useState<Date>();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [amount, setAmount] = useState<number | "">("");
  const [transactionId, setTransactionId] = useState("");
  const [method, setMethod] = useState<PaymentMethod | "">("");
  const [showForm, setShowForm] = useState(false);

  const paidTotal = useMemo(
    () => payments.reduce((sum, p) => sum + p.amount, 0),
    [payments],
  );

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Heading.configure({
        levels: [1, 2, 3],
      }),
    ],
    content: "<h1>test</h1>",
  });

  if (!editor) return null;

  const totalBill = 14000;

  const balance = totalBill - paidTotal;
  const isOverpaid = balance < 0;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === "" || /^\d+(\.\d{0,2})?$/.test(val)) {
      setAmount(val === "" ? "" : Number(val));
    }
  };

  const isValid = amount !== "" && Number(amount) > 0 && method !== "";

  const handleRecordPayment = () => {
    if (!isValid) return;
    const newPayment: Payment = {
      id: crypto.randomUUID(),
      amount: Number(amount),
      transactionId: transactionId.trim() || undefined,
      method,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    };

    setPayments((prev) => [newPayment, ...prev]);

    // Reset
    setAmount("");
    setTransactionId("");
    setMethod("");
    setShowForm(false);
  };

  return (
    <div>
      <div className="fixed top-0 w-full bg-white py-2 border-b border-(--border100) mb-4">
        <h3 className="text-sm font-semibold uppercase">{tabName || "PENDING PAYMENT"}</h3>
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
                  <DropdownMenuItem className="cursor-pointer rounded-none hover:text-primary">
                    <MdDownload className="mr-2 h-4 w-4 hover:text-primary" />
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer rounded-none hover:text-primary">
                    <MdArchive className="mr-2 h-4 w-4 hover:text-primary" />
                    Archive
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="">
            <Tabs defaultValue="summary">
              <TabsList className="border-b w-full justify-start rounded-none bg-transparent p-0 h-auto my-4 overflow-y-auto">
                {[
                  "summary",
                  "mpi",
                  "job card",
                  "invoice",
                  "payments",
                  "documents",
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
                              {item?.name?.split(" ")[0] || "Mercedes Benz"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Model
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {item?.name?.split(" ").slice(1).join(" ") ||
                                "Actros"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Registration No
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {item?.code || "KDG 113W"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Year of Manufacture
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              N/A
                            </TableCell>
                          </TableRow>

                          <TableRow className="hover:bg-blue-50/40 transition-colors">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Engine Size
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              N/A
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
                                Speed Governor Installation / Certification
                              </div>
                              <div className="text-[12px] text-gray-500 mt-0.5">
                                LEGAL SERVICES
                              </div>
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900 text-right">
                              {item?.price || "KSh 7,000.00"}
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
                              Justus Maina
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Created on
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              {item?.date || "Jan 23, 2026"}
                            </TableCell>
                          </TableRow>

                          <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Customer
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              NEVADA PALACE HOTEL LIMITED
                            </TableCell>
                          </TableRow>

                          <TableRow className="hover:bg-blue-50/40 transition-colors bg-gray-50/30">
                            <TableCell className="px-5 py-4 text-[12px] text-gray-600 border-r border-gray-200 font-medium">
                              Mobile
                            </TableCell>
                            <TableCell className="px-5 py-4 text-[12px] font-medium text-gray-900">
                              +254713405392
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
                <Accordion
                  type="single"
                  collapsible
                  className="space-y-3 border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
                >
                  <AccordionItem value="vehicle">
                    <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                      Vehicle Details
                    </AccordionTrigger>
                    <AccordionContent className="mt-4 border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] mb-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">
                            Number Plate / Registration *
                          </label>
                          <Input
                            name="code"
                            placeholder="e.g. KDR 389P"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div className="w-full">
                          <label className="text-sm font-medium">Make *</label>
                          <Select>
                            <SelectTrigger className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded w-full">
                              <SelectValue placeholder="Select make" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1116">1116</SelectItem>
                              <SelectItem value="1216">1216</SelectItem>
                              <SelectItem value="180">180</SelectItem>
                              <SelectItem value="23">23</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Model *</label>
                          <Select>
                            <SelectTrigger className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded w-full">
                              <SelectValue placeholder="Select model" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="modal_one">
                                Model One
                              </SelectItem>
                              <SelectItem value="modal_two">
                                Model Two
                              </SelectItem>
                              <SelectItem value="modal_three">
                                Model Three
                              </SelectItem>
                              <SelectItem value="modal_four">
                                Model Four
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            Year Of Manufacture
                          </label>
                          <Input
                            name="year"
                            placeholder="Enter Year"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            VIN / Chassis Number
                          </label>
                          <Input
                            name="vin"
                            placeholder="Number"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            Engine Size
                          </label>
                          <Input
                            name="engineSize"
                            placeholder="Engine Size"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            Mileage (Optional)
                          </label>
                          <Input
                            name="engineSize"
                            type="number"
                            placeholder="Mileage"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            Fuel (Optional)
                          </label>
                          <Input
                            name="engineSize"
                            placeholder="Fuel"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            Speed Govornor Installer *
                          </label>
                          <Input
                            name="engineSize"
                            placeholder="PGL CONTRO"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">
                            Speed Govornor Serial No *
                          </label>
                          <Input
                            name="engineSize"
                            placeholder="Serial Number"
                            className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1 block">
                            Speed Govornor Installation Date
                          </label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                data-empty={!date}
                                className="rounded w-full data-[empty=true]:text-muted-foreground justify-between text-left font-normal border border-(--border100) h-[44px] shadow-none"
                              >
                                {date ? (
                                  format(date, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                                <ChevronDownIcon />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                defaultMonth={date}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1 block">
                            Speed Govornor Inspection Date
                          </label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                data-empty={!date}
                                className="rounded data-[empty=true]:text-muted-foreground w-full justify-between text-left font-normal border border-(--border100) h-[44px] shadow-none"
                              >
                                {date ? (
                                  format(date, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                                <ChevronDownIcon />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                defaultMonth={date}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1 block">
                            Speed Govornor Renewal Date
                          </label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                data-empty={!date}
                                className="rounded data-[empty=true]:text-muted-foreground w-full justify-between text-left font-normal border border-(--border100) h-[44px] shadow-none"
                              >
                                {date ? (
                                  format(date, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                                <ChevronDownIcon />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                defaultMonth={date}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Inspection Sections */}
                  <AccordionItem value="inspection">
                    <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                      Multi Point Inspection (MPI)
                    </AccordionTrigger>
                    <AccordionContent className="border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                      <Accordion type="multiple" className="space-y-4">
                        <p className="text-sm font-medium">
                          You can update your inspection template{" "}
                          <Link to="" className="text-primary">
                            here
                          </Link>
                        </p>
                        <div className="flex items-center flex-wrap gap-3">
                          <button className="py-1 px-4 rounded text-[12px] bg-green-600 text-white">
                            OKAY
                          </button>
                          <button className="py-1 px-4 rounded text-[12px] bg-yellow-600 text-white">
                            MAY NEED ATTENTION
                          </button>
                          <button className="py-1 px-4 rounded text-[12px] bg-red-600 text-white">
                            IMMEDIATE ATTENTION
                          </button>
                          <button className="py-1 px-4 rounded text-[12px] bg-gray-400 text-white">
                            NOT CHECKED
                          </button>
                        </div>
                        {mpiSections.map((section) => (
                          <AccordionItem
                            key={section.title}
                            value={section.title}
                          >
                            <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                              {section.title}
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="border rounded overflow-hidden">
                                <Table>
                                  <TableHeader>
                                    <TableRow>
                                      <TableHead>Item</TableHead>
                                      <TableHead>Status</TableHead>
                                      <TableHead>
                                        Notes / Recommendation
                                      </TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {section.items.map((i) => (
                                      <TableRow key={i}>
                                        <TableCell>{i}</TableCell>
                                        <TableCell>
                                          <select className="border rounded px-2 py-1 text-sm">
                                            <option>OK</option>
                                            <option>Attention</option>
                                            <option>Critical</option>
                                          </select>
                                        </TableCell>
                                        <TableCell>
                                          <Input placeholder="Notes" />
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>

              {/* JOB CARD */}
              <TabsContent value="job card">
                <Accordion type="single" collapsible className="space-y-3">
                  <div className="border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                    {/* Technician */}
                    <AccordionItem value="technician">
                      <AccordionTrigger className="cursor-pointer hover:no-underline hover:text-primary">
                        Technician
                      </AccordionTrigger>
                      <AccordionContent className="mb-4 border border-(--border100) rounded p-4 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                        <div className="grid gap-4">
                          <Select>
                            <SelectTrigger className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded w-full">
                              <SelectValue placeholder="Select model" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="modal_one">
                                Justus Maina
                              </SelectItem>
                              <SelectItem value="modal_two">
                                Justus Maina
                              </SelectItem>
                              <SelectItem value="modal_three">
                                Justus Maina
                              </SelectItem>
                              <SelectItem value="modal_four">
                                Justus Maina
                              </SelectItem>
                            </SelectContent>
                          </Select>

                          <button className="bg-primary text-white px-4 py-1 rounded text-sm w-fit">
                            Save
                          </button>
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
                          <div className="flex items-center gap-4 border-b px-3 py-2 text-sm bg-white">
                            {/* Heading */}
                            <select
                              className="border rounded px-2 py-1 text-sm"
                              // onChange={(e) =>
                              //   editor.chain().focus().toggleHeading({ level: Number(e.target.value) }).run()
                              // }
                            >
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
                        <div className="flex items-center gap-2 mt-4">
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
                        <PartsAccordion />
                      </AccordionContent>
                    </AccordionItem>
                  </div>
                </Accordion>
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
                          NEVADA PALACE HOTEL LIMITED
                        </p>
                        <p className="text-[12px] text-gray-600">
                          mlzxs@stmechanic.com
                        </p>
                        <p className="text-[12px] text-gray-600">
                          +254713405392
                        </p>
                        <p className="text-[12px] text-gray-600">
                          Mercedes Benz Actros - KDG 113W
                        </p>
                      </div>
                    </div>

                    <div className="text-left md:text-right">
                      <div className="text-base font-bold text-primary uppercase tracking-wide">
                        PENDING
                      </div>
                      <div className="text-sm font-medium mt-1">
                        estimate #{item?.id || "PGL89237"}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        Order Date: {item?.date || "Jan 23, 2026"}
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
                        <TableRow className="border-b border-gray-100 hover:bg-blue-50/40 transition-colors">
                          <TableCell className="px-5 py-4 border-r border-gray-200">
                            <div className="text-[12px] font-medium text-gray-900">
                              RENEWAL CERTIFICATE
                            </div>
                            <div className="text-[12px] text-gray-500 mt-0.5">
                              Speed Governor Renewal
                            </div>
                          </TableCell>
                          <TableCell className="px-5 py-4 text-center text-[12px] font-medium text-gray-900 border-r border-gray-200">
                            1
                          </TableCell>
                          <TableCell className="px-5 py-4 text-right text-[12px] font-medium text-gray-900 border-r border-gray-200">
                            KSh 5,500.00
                          </TableCell>
                          <TableCell className="px-5 py-4 text-right text-[12px] font-semibold text-gray-900">
                            KSh 5,500.00
                          </TableCell>
                        </TableRow>

                        {/* Summary rows */}
                        <TableRow>
                          <TableCell
                            colSpan={3}
                            className="px-5 py-2 text-right text-[12px] text-gray-700"
                          >
                            Subtotal
                          </TableCell>
                          <TableCell className="px-5 py-2 text-right text-[12px] font-medium">
                            KSh 5,500.00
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
                            KSh 0.00
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell
                            colSpan={3}
                            className="px-5 py-2 text-right text-[12px] text-gray-700"
                          >
                            Taxes
                          </TableCell>
                          <TableCell className="px-5 py-2 text-right text-[12px] font-medium">
                            KSh 0.00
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
                            KSh 5,500.00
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
                            KSh 5,500.00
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
                    <div className="border border-red-400 rounded p-4 mb-5 space-y-4">
                      {/* Amount */}
                      <div>
                        <label className="text-sm font-medium">
                          Amount Paid *
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={amount}
                          onChange={handleAmountChange}
                          placeholder="0.00"
                          className="w-full border rounded px-3 py-2 text-sm"
                        />
                      </div>

                      {/* Transaction ID */}
                      <div>
                        <label className="text-sm font-medium">
                          Transaction ID (Optional)
                        </label>
                        <input
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          className="w-full border rounded px-3 py-2 text-sm"
                        />
                      </div>

                      {/* Method */}
                      <div>
                        <label className="text-sm font-medium">
                          Paid Through *
                        </label>
                        <Select
                          value={method || undefined}
                          onValueChange={(v: PaymentMethod) => setMethod(v)}
                        >
                          <SelectTrigger className="shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded w-full max-h-[39px]">
                            <SelectValue placeholder="Select Method" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CASH">Cash</SelectItem>
                            <SelectItem value="MPESA">M-Pesa</SelectItem>
                            <SelectItem value="BANK/CHEQUE/PDQ">
                              Bank / Cheque / PDQ
                            </SelectItem>
                            <SelectItem value="OTHERS MOBILE WALLETS">
                              Other Mobile Wallets
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 flex-wrap">
                    <Button
                      onClick={() => {
                        if (showForm) {
                          handleRecordPayment();
                        } else {
                          setShowForm(true);
                        }
                      }}
                      disabled={showForm && !isValid}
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
                    <div className="flex items-center justify-between text-xs md:text-sm font-medium mb-2 px-1">
                      <span>PAID VIA</span>
                      <span>DATE</span>
                      <span>AMOUNT</span>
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
              <TabsContent value="documents">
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
                    />
                  </label>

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
                      <div className="border rounded-xl min-h-[260px] flex flex-col items-center justify-center gap-4 text-center">
                        <div className="w-40 h-40 bg-gray-100 rounded-full" />
                        <p className="text-lg font-semibold tracking-wide">
                          No Documents Found
                        </p>
                      </div>
                    </TabsContent>

                    {/* Gallery View */}
                    <TabsContent value="gallery">
                      <div className="border rounded-xl min-h-[260px] flex items-center justify-center text-gray-500">
                        No files available
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </TabsContent>

              {/* COMMENTS */}
              <TabsContent value="comments" className="">
                <div className="border rounded-md p-5">
                  <h3 className="text-base font-semibold mb-4">Comments</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                        JM
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Justus Maina</div>
                        <div className="text-sm text-gray-500">
                          1 minute ago
                        </div>
                        <p className="mt-1">...</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-3 border-t pt-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                      JM
                    </div>
                    <div className="flex-1 relative">
                      <Input
                        placeholder="Leave a comment"
                        className="pr-24 py-4"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        {/* <button className="text-gray-500 hover:text-gray-800">
                            <span className="text-xl">📎</span>
                          </button> */}
                        <button className="text-primary hover:text-primary cursor-pointer">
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

// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// interface Item {
//   id: string;
//   code: string;
//   date: string;
//   tag: string;
//   name: string;
//   price: string;
// }

// interface PendingPaymentEditContentProps {
//   item: Item | null;
// }

// export default function PendingPaymentEditContent({ item }: PendingPaymentEditContentProps) {
//   return (
//     <div className="space-y-8 py-4 px-6">
//       <div>
//         <h3 className="text-sm font-semibold mb-4">INVOICE DETAILS</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium mb-1 block">Invoice Code *</label>
//             <Input defaultValue={item?.code || ""} />
//           </div>
//           <div>
//             <label className="text-sm font-medium mb-1 block">Due Date</label>
//             <Input defaultValue={item?.date || ""} />
//           </div>
//         </div>
//       </div>
//       <div>
//         <h3 className="text-sm font-semibold mb-4">CUSTOMER & AMOUNT</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium mb-1 block">Customer Name *</label>
//             <Input defaultValue={item?.name.split(" - ")[0] || ""} />
//           </div>
//           <div>
//             <label className="text-sm font-medium mb-1 block">Pending Amount *</label>
//             <Input defaultValue={item?.price || ""} />
//           </div>
//           <div>
//             <label className="text-sm font-medium mb-1 block">Payment Method</label>
//             <Select>
//               <SelectTrigger>
//                 <SelectValue placeholder="Select Method" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="cash">Cash</SelectItem>
//                 <SelectItem value="card">Card</SelectItem>
//                 <SelectItem value="transfer">Bank Transfer</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//         </div>
//       </div>
//       <div>
//         <h3 className="text-sm font-semibold mb-4">PAYMENT NOTES</h3>
//         <div className="grid grid-cols-1 gap-4">
//           <div>
//             <label className="text-sm font-medium mb-1 block">Reminder Message</label>
//             <textarea className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[100px]" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
