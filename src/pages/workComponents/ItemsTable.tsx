import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import Loader from "@/components/ui/Loader";

interface Item {
  id: string;
  code: string;
  date: string;
  tag: string;
  name: string;
  price: string;
}

interface ActionItem {
  label: string;
  icon: React.ReactNode;
  onClick?: (item: Item) => void;
}

interface ItemsTableProps {
  items: Item[];
  onItemClick: (item: Item) => void;
  viewMode: "list" | "card";
  actions: ActionItem[];
  loading?: boolean;
}

// function TableSkeleton() {
//   return (
//     <>
//       {Array.from({ length: 5 }).map((_, i) => (
//         <TableRow key={i} className="border-b border-gray-200">
//           <TableCell className="px-4 py-3 border-r border-gray-200">
//             <Skeleton className="h-5 w-20 rounded" />
//           </TableCell>
//           <TableCell className="px-4 py-3 border-r border-gray-200">
//             <Skeleton className="h-4 w-24 rounded" />
//           </TableCell>
//           <TableCell className="px-4 py-3 border-r border-gray-200">
//             <Skeleton className="h-5 w-28 rounded" />
//           </TableCell>
//           <TableCell className="px-4 py-3 border-r border-gray-200">
//             <Skeleton className="h-4 w-48 rounded" />
//           </TableCell>
//           <TableCell className="px-4 py-3 border-r border-gray-200 text-right">
//             <Skeleton className="h-4 w-20 rounded ml-auto" />
//           </TableCell>
//           <TableCell className="px-4 py-3 text-right">
//             <Skeleton className="h-8 w-24 rounded ml-auto" />
//           </TableCell>
//         </TableRow>
//       ))}
//     </>
//   );
// }

// function CardSkeleton() {
//   return (
//     <>
//       {Array.from({ length: 6 }).map((_, i) => (
//         <div
//           key={i}
//           className="border rounded p-4 bg-white border-gray-200 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] space-y-2"
//         >
//           <Skeleton className="h-5 w-20 rounded" />
//           <Skeleton className="h-4 w-24 rounded" />
//           <Skeleton className="h-5 w-28 rounded" />
//           <Skeleton className="h-4 w-full rounded" />
//           <Skeleton className="h-4 w-16 rounded ml-auto" />
//         </div>
//       ))}
//     </>
//   );
// }

export default function ItemsTable({
  items,
  onItemClick,
  viewMode,
  actions,
  loading = false,
}: ItemsTableProps) {
  if (viewMode === "card") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <Loader />
        ) : items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              onClick={() => onItemClick(item)}
              className="border rounded p-4 bg-white cursor-pointer border-gray-200 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
            >
              <Badge variant="destructive" className="mb-2 text-xs">
                {item.code}
              </Badge>
              <p className="text-sm text-gray-600">{item.date}</p>
              <Badge className="capitalize bg-black text-xs my-2">
                {item.tag.replaceAll("_", " ")}
              </Badge>
              <p className="text-sm font-medium text-gray-900">{item.name}</p>
              <p className="text-sm font-semibold mt-3 text-left">
                {item.price}
              </p>
            </div>
          ))
        ) : (
          <div className="col-span-3 h-24 flex items-center justify-center text-gray-500 text-sm">
            No items found
          </div>
        )}
      </div>
    );
  }

  return (
    <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
      <TableHeader>
        <TableRow className="border-b border-gray-200">
          {[
            "Reg. No",
            "Date",
            "Service",
            "Customer / Vehicle",
            "Price",
            "Actions",
          ].map((h, i) => (
            <TableHead
              key={i}
              className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200
                  ${h === "Price" || h === "Actions" ? "text-right" : ""}
                  ${h === "Actions" ? "w-[120px]" : ""}`}
            >
              <div className="flex items-center gap-1 select-none">{h}</div>
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>

      {loading ? (
        <TableBody>
          <TableRow>
            <TableCell colSpan={8} className="h-24">
              <div className="flex items-center justify-center w-full">
                <Loader />
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      ) : (
        <TableBody>
          {items.length > 0 ? (
            items.map((item) => (
              <TableRow
                key={item.id}
                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                onClick={() => onItemClick(item)}
              >
                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  <Badge variant="destructive" className="text-xs">
                    {item.code}
                  </Badge>
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {item.date}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  <Badge className="capitalize bg-black text-xs">
                    {item.tag.replaceAll("_", " ")}
                  </Badge>
                </TableCell>

                <TableCell className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">
                  {item.name}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm text-right font-medium border-r border-gray-200">
                  {item.price}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-[13px] rounded font-medium h-[34px] border border-primary text-primary hover:bg-primary hover:text-white"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Actions <ChevronDown className="ml-1 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      {actions.map((action, index) => (
                        <DropdownMenuItem
                          key={index}
                          onClick={(e) => {
                            e.stopPropagation();
                            action.onClick?.(item);
                          }}
                        >
                          <span className="mr-2 h-4 w-4 flex items-center">
                            {action.icon}
                          </span>
                          {action.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-gray-500">
                No items found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      )}
    </Table>
  );
}

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// // import {
// //   MdOpenInNew,
// //   MdEdit,
// //   MdContentCopy,
// //   MdDownload,
// //   MdArchive,
// //   MdSchedule,
// // } from "react-icons/md";
// // import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
// import { ChevronDown } from "lucide-react";

// interface Item {
//   id: string;
//   code: string;
//   date: string;
//   tag: string;
//   name: string;
//   price: string;
// }

// interface ActionItem {
//   label: string;
//   icon: React.ReactNode;
//   onClick?: (item: Item) => void;
// }

// interface ItemsTableProps {
//   items: Item[];
//   onItemClick: (item: Item) => void;
//   viewMode: "list" | "card";
//   actions: ActionItem[];
//   bookings?: any;
// }

// export default function ItemsTable({ items, onItemClick, viewMode, actions, bookings }: ItemsTableProps) {
//   console.log("ItemsTable received bookings:", items);
//   if (viewMode === "card") {
//     return (
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//         {items.map((item) => (
//           <div
//             key={item.id}
//             onClick={() => onItemClick(item)}
//             className="border rounded p-4 bg-white cursor-pointer border-gray-200  shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
//           >
//             <Badge variant="destructive" className="mb-2 text-xs">
//               {item.code}
//             </Badge>

//             <p className="text-sm text-gray-600">{item.date}</p>

//             <Badge className="capitalize bg-black text-xs my-2">
//               {item.tag.replaceAll("_", " ")}
//             </Badge>

//             <p className="text-sm font-medium text-gray-900">
//               {item.name}
//             </p>

//             <p className="text-sm font-semibold text-right mt-3">
//               {item.price}
//             </p>
//           </div>
//         ))}
//       </div>
//     );
//   }

//   return (
//     <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
//       <TableHeader>
//         <TableRow className="border-b border-gray-200">
//           {[
//             "Reg. No",
//             "Date",
//             "Service",
//             "Customer / Vehicle",
//             "Price",
//             "Actions",
//           ].map((h, i) => (
//             <TableHead
//               key={i}
//               className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
//             >
//               <div className="flex items-center gap-1 select-none">
//                 {h}
//               </div>
//             </TableHead>
//           ))}
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         {items.length > 0 ? (
//           items.map((item) => (
//             <TableRow
//               key={item.id}
//               className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
//               onClick={() => onItemClick(item)}
//             >
//               <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
//                 <Badge variant="destructive" className="text-xs">
//                   {item.code}
//                 </Badge>
//               </TableCell>
//               <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
//                 {item.date}
//               </TableCell>
//               <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
//                 <Badge className="capitalize bg-black text-xs">
//                   {item.tag.replace("_", " ")}
//                 </Badge>
//               </TableCell>
//               <TableCell className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">
//                 {item.name}
//               </TableCell>
//               <TableCell className="px-4 py-3 text-sm text-right font-medium border-r border-gray-200">
//                 {item.price}
//               </TableCell>
//               <TableCell className="px-4 py-3 text-sm text-right">
//                 <DropdownMenu>
//                   <DropdownMenuTrigger asChild>
//                     <Button
//                       size="sm"
//                       variant="outline"
//                       className="text-[13px] rounded font-medium h-[34px] border border-primary text-primary hover:bg-primary hover:text-white"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       Actions <ChevronDown className="ml-1 h-4 w-4" />
//                     </Button>
//                   </DropdownMenuTrigger>
//                   <DropdownMenuContent align="end">
//                     {actions.map((action, index) => (
//                       <DropdownMenuItem
//                         key={index}
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           action.onClick?.(item);
//                         }}
//                       >
//                         <span className="mr-2 h-4 w-4 flex items-center">
//                           {action.icon}
//                         </span>
//                         {action.label}
//                       </DropdownMenuItem>
//                     ))}
//                   </DropdownMenuContent>
//                   {/* <DropdownMenuContent align="end">
//                     <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onItemClick(item); }}>
//                       <MdOpenInNew className="mr-2 h-4 w-4" /> Open
//                     </DropdownMenuItem>
//                     <DropdownMenuItem>
//                       <FaWhatsapp className="mr-2 h-4 w-4" /> Share via WhatsApp
//                     </DropdownMenuItem>
//                     <DropdownMenuItem>
//                       <FaEnvelope className="mr-2 h-4 w-4" /> Share via E-Mail
//                     </DropdownMenuItem>
//                     <DropdownMenuItem>
//                       <MdSchedule className="mr-2 h-4 w-4" /> Schedule Booking
//                     </DropdownMenuItem>
//                     <DropdownMenuItem>
//                       <MdEdit className="mr-2 h-4 w-4" /> Edit
//                     </DropdownMenuItem>
//                     <DropdownMenuItem>
//                       <MdContentCopy className="mr-2 h-4 w-4" /> Duplicate
//                     </DropdownMenuItem>
//                     <DropdownMenuItem>
//                       <MdDownload className="mr-2 h-4 w-4" /> Download
//                     </DropdownMenuItem>
//                     <DropdownMenuItem>
//                       <MdArchive className="mr-2 h-4 w-4 text-gray-600" /> Archive
//                     </DropdownMenuItem>
//                   </DropdownMenuContent> */}
//                 </DropdownMenu>
//               </TableCell>
//             </TableRow>
//           ))
//         ) : (
//           <TableRow>
//             <TableCell colSpan={6} className="h-24 text-center text-gray-500">
//               No items found
//             </TableCell>
//           </TableRow>
//         )}
//       </TableBody>
//     </Table>
//   );
// }
