import { LiaTrashRestoreAltSolid } from "react-icons/lia";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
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
import { ChevronDown } from "lucide-react";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Heading from "@tiptap/extension-heading";
import logo from "../../assets/black-logo.png";


interface Item {
  id: string;
  code: string;
  date: string;
  tag: string;
  name: string;
  price: string;
}

interface ArchivedEditContentProps {
  item: Item | null;
}

export default function ArchivedEditContent({ item }: ArchivedEditContentProps) {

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

  return (
    <div>      
      <div className="fixed top-0 w-full bg-white py-2 border-b border-(--border100) mb-4">
        <h3 className="text-sm font-semibold">ARCHIVED</h3>
      </div>
      <div className="modal_wrapper mt-8 p-3! md:p-6 max-w-[95vw] sm:max-w-[650px] lg:min-w-full shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
        <div className="">
          {/* Header / Job Info */}
          <div className="pb-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="text-sm font-medium text-gray-600">
                  JOB: <span className="font-bold text-black">#{item?.id || "PGL89237"}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="outline" className="bg-red-100 text-red-800 border-red-300">
                    {item?.code || "KDG 113W"}
                  </Badge>
                  <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-300">
                    {item?.name?.split(" ")[0] || "MERCEDES BENZ"}
                  </Badge>
                  <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">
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
                  className="w-56 scrollbar-hide rounded divide-y-[1px] divide-[var(--border100)] shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                >
                  <DropdownMenuItem className="cursor-pointer rounded-none hover:text-primary">
                    <LiaTrashRestoreAltSolid className="mr-2 h-4 w-4 hover:text-primary" />
                    Un-Archive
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
                  "invoice",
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
                                {item?.name?.split(" ").slice(1).join(" ") || "Actros"}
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
                                <div className="text-[12px] text-gray-500 mt-0.5">LEGAL SERVICES</div>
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
                      <h3 className="text-sm font-semibold mb-3">Others Details</h3>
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

                {/* INVOICE */}
                <TabsContent value="invoice">
                  <div className="space-y-6 max-w-4xl mx-auto">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-6 border-b border-gray-200">
                      <div className="flex flex-col gap-2">
                        <div className="w-24 h-auto">
                          <img src={logo} alt="Company Logo" />
                        </div>
                        <div>
                          <h2 className="text-sm font-semibold text-gray-900">Power Governors Limited, PGL - HQ</h2>
                          <p className="text-[13px] text-gray-600">pacs@powergovernors.co.ke</p>
                          <p className="text-[13px] text-gray-600">0723-142692 or 0728-826247</p>
                        </div>
                        <div>
                          <p className="text-[12px] font-semibold">Billed to</p>
                          <p className="text-[12px] text-gray-600">NEVADA PALACE HOTEL LIMITED</p>
                          <p className="text-[12px] text-gray-600">mlzxs@stmechanic.com</p>
                          <p className="text-[12px] text-gray-600">+254713405392</p>
                          <p className="text-[12px] text-gray-600">Mercedes Benz Actros - KDG 113W</p>
                        </div>
                      </div>

                      <div className="text-left md:text-right">
                        <div className="text-base font-bold text-primary uppercase tracking-wide">PENDING</div>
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
                              <div className="text-[12px] font-medium text-gray-900">RENEWAL CERTIFICATE</div>
                              <div className="text-[12px] text-gray-500 mt-0.5">Speed Governor Renewal</div>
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
                            <TableCell colSpan={3} className="px-5 py-2 text-right text-[12px] text-gray-700">
                              Subtotal
                            </TableCell>
                            <TableCell className="px-5 py-2 text-right text-[12px] font-medium">
                              KSh 5,500.00
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell colSpan={3} className="px-5 py-2 text-right text-[12px] text-gray-700">
                              Service Fee
                            </TableCell>
                            <TableCell className="px-5 py-2 text-right text-[12px] font-medium">KSh 0.00</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell colSpan={3} className="px-5 py-2 text-right text-[12px] text-gray-700">
                              Discount
                            </TableCell>
                            <TableCell className="px-5 py-2 text-right text-[12px] font-medium">KSh 0.00</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell colSpan={3} className="px-5 py-2 text-right text-[12px] text-gray-700">
                              Taxes
                            </TableCell>
                            <TableCell className="px-5 py-2 text-right text-[12px] font-medium">KSh 0.00</TableCell>
                          </TableRow>

                          <TableRow className="border-t border-gray-200 bg-gray-50">
                            <TableCell colSpan={3} className="px-5 py-3 text-right text-[13px] font-semibold">
                              Total
                            </TableCell>
                            <TableCell className="px-5 py-3 text-right text-[13px] font-semibold text-green-700">
                              KSh 5,500.00
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell colSpan={3} className="px-5 py-2 text-right text-[12px] text-gray-700">
                              Paid
                            </TableCell>
                            <TableCell className="px-5 py-2 text-right text-[12px]">KSh 0.00</TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell colSpan={3} className="px-5 py-3 text-right text-[12px] font-semibold text-primary">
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

            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}





// import { Input } from "@/components/ui/input";

// interface Item {
//   id: string;
//   code: string;
//   date: string;
//   tag: string;
//   name: string;
//   price: string;
// }

// interface ArchivedEditContentProps {
//   item: Item | null;
// }

// export default function ArchivedEditContent({ item }: ArchivedEditContentProps) {
//   return (
//     <div className="space-y-8 py-4 px-6">
//       <div>
//         <h3 className="text-sm font-semibold mb-4">ARCHIVED ITEM INFO</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium mb-1 block">Archive Code *</label>
//             <Input defaultValue={item?.code || ""} />
//           </div>
//           <div>
//             <label className="text-sm font-medium mb-1 block">Archive Date</label>
//             <Input defaultValue={item?.date || ""} />
//           </div>
//         </div>
//       </div>
//       <div>
//         <h3 className="text-sm font-semibold mb-4">DETAILS</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium mb-1 block">Item Name *</label>
//             <Input defaultValue={item?.name || ""} />
//           </div>
//           <div>
//             <label className="text-sm font-medium mb-1 block">Reason for Archive</label>
//             <Input />
//           </div>
//         </div>
//       </div>
//       <div>
//         <h3 className="text-sm font-semibold mb-4">ARCHIVE NOTES</h3>
//         <div className="grid grid-cols-1 gap-4">
//           <div>
//             <label className="text-sm font-medium mb-1 block">Additional Info</label>
//             <textarea className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[100px]" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }