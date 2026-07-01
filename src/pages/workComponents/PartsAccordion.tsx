import { useFieldArray, Controller, type Control, useWatch } from "react-hook-form";
import { ImBin } from "react-icons/im";

type Item = { id: number; product: string; quantity: string; price: string; amount: string };

type Props = { control: Control<{ items: Item[] }> };

const currency = (n: number) =>
  n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PartsAccordion({ control }: Props) {
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  // Use useWatch to get live values for calculations without triggered re-renders that lose focus
  const watchedItems = useWatch({
    control,
    name: "items",
  });

  const getAmount = (price: string | number, quantity: string | number) => {
    return Number(price || 0) * Number(quantity || 0);
  };

  return (
    <div>
      {fields.map((field, index) => {
        const livePrice = watchedItems?.[index]?.price || 0;
        const liveQuantity = watchedItems?.[index]?.quantity || 0;
        const amount = getAmount(livePrice, liveQuantity);

        return (
          <div key={field.id} className="grid grid-cols-12 gap-3 items-center mb-3">
            {/* Product */}
            <div className="col-span-4">
              <label className="text-[13px] font-medium mb-1 block">Product</label>
              <Controller
                control={control}
                name={`items.${index}.product`}
                render={({ field: f }) => (
                  <input
                    {...f}
                    type="text"
                    placeholder="Enter Product Name"
                    className="w-full border shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border-(--border100) rounded px-3 py-2 text-sm focus:outline-primary"
                  />
                )}
              />
            </div>

            {/* Quantity */}
            <div className="col-span-2">
              <label className="text-[13px] font-medium mb-1 block">Quantity</label>
              <Controller
                control={control}
                name={`items.${index}.quantity`}
                render={({ field: f }) => (
                  <input
                    {...f}
                    type="number"
                    min={1}
                    className="w-full border rounded px-3 py-2 text-sm focus:outline-primary"
                  />
                )}
              />
            </div>

            {/* Price */}
            <div className="col-span-2">
              <label className="text-[13px] font-medium mb-1 block">Price</label>
              <Controller
                control={control}
                name={`items.${index}.price`}
                render={({ field: f }) => (
                  <input
                    {...f}
                    type="number"
                    min={0}
                    step="0.01"
                    className="w-full border rounded px-3 py-2 text-sm focus:outline-primary"
                  />
                )}
              />
            </div>

            {/* Amount */}
            <div className="col-span-3">
              <label className="text-[13px] font-medium mb-1 block">Amount</label>
              <input
                readOnly
                value={currency(amount)}
                className="w-full border rounded px-3 py-2 text-sm bg-gray-50 focus:outline-none"
              />
            </div>

            {/* Delete */}
            <div className="col-span-1 text-right mt-[28px]">
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-red-500 text-lg cursor-pointer hover:scale-110 transition-transform"
              >
                <ImBin />
              </button>
            </div>
          </div>
        );
      })}

      {/* Add row button */}
      <div className="flex justify-center my-4 w-full rounded border border-(--border100) overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
        <button
          type="button"
          onClick={() =>
            append({
              id: Date.now(),
              product: "",
              quantity: "1",
              price: "0",
              amount: "0",
            })
          }
          className="text-primary font-medium text-sm cursor-pointer py-2.5 w-full hover:bg-gray-50"
        >
          + Add Row
        </button>
      </div>

      {/* Total */}
      <p className="text-sm text-right font-medium mt-2">
        TOTAL COST :{" "}
        <span className="text-gray-500 font-bold">
          {currency(
            (watchedItems || []).reduce(
              (sum: number, item: any) => sum + getAmount(item.price, item.quantity),
              0
            )
          )}
        </span>
      </p>
    </div>
  );
}



// import { useMemo, useState } from "react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { ImBin } from "react-icons/im";

// type ProductOption = {
//   label: string;
//   price: number;
// };

// type Row = {
//   id: string;
//   product?: ProductOption;
//   quantity: number;
// };

// type items = {
//   id: number;
//   job_card_id: string;
//   product: string;
//   quantity: string;
//   price: string;
//   amount: string;
//   created_at: string;
//   updated_at: string;
// }

// const PRODUCTS: ProductOption[] = [
//   { label: "UYSRGQ", price: 0 },
//   { label: "7PCJLT", price: 0 },
//   { label: "GZMM0O", price: 0 },
//   { label: "REPLACEMENT CERTIFICATE(PGLHQ2)", price: 100 },
//   { label: "RENEWAL CERTIFICATE(PGLHQ1)", price: 1800 },
// ];

// const currency = (n: number) => `Ksh ${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// export default function PartsAccordion({items}: {items: items[]}) {

//   console.log("job card items", items);
//   const [rows, setRows] = useState<Row[]>([]);

//   const addRow = () => {
//     setRows((r) => [
//       ...r,
//       { id: crypto.randomUUID(), quantity: 1 },
//     ]);
//   };

//   const removeRow = (id: string) => setRows((r) => r.filter((x) => x.id !== id));

//   const updateProduct = (id: string, productLabel: string) => {
//     const product = PRODUCTS.find((p) => p.label === productLabel);
//     setRows((r) => r.map((row) => (row.id === id ? { ...row, product } : row)));
//   };

//   const updateQty = (id: string, qty: number) => {
//     if (qty < 1) qty = 1;
//     setRows((r) => r.map((row) => (row.id === id ? { ...row, quantity: qty } : row)));
//   };

//   const getAmount = (row: Row) => (row.product ? row.product.price * row.quantity : 0);

//   const total = useMemo(() => rows.reduce((s, r) => s + getAmount(r), 0), [rows]);

//   return (
//     <div className="">
//       {rows.map((row) => (
//         <div key={row.id} className="grid grid-cols-12 gap-3 items-center mb-3">
//           {/* Product */}
//             <div className="col-span-4">
//                 <label className="text-[13px] font-medium mb-1 block">Product</label>
//                 <Select
//                         value={row.product?.label || ""}
//                         onValueChange={(value) => updateProduct(row.id, value)}
//                     >
//                     <SelectTrigger className="shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded w-full max-h-[39px]">
//                         <SelectValue placeholder="Product" />
//                     </SelectTrigger>

//                     <SelectContent>
//                         {PRODUCTS.map((p, i) => (
//                             <SelectItem key={i} value={p.label}>
//                             {p.label}
//                             </SelectItem>
//                         ))}
//                     </SelectContent>
//                 </Select>
//             </div>

//           {/* Quantity */}
//           <div className="col-span-2">
//             <label className="text-[13px] font-medium mb-1 block">Quantity</label>
//             <input
//               type="number"
//               min={1}
//               id="qu"
//               value={row.quantity}
//               onChange={(e) => updateQty(row.id, Number(e.target.value))}
//               className="w-full border rounded px-3 py-2 text-sm"
//             />
//           </div>

//           {/* Buying Price */}
//           <div className="col-span-2">
//             <label className="text-[13px] font-medium mb-1 block">Price</label>
//             <input
//               readOnly
//               value={row.product ? `KSh ${row.product.price}` : "KSh 0"}
//               className="w-full border rounded px-3 py-2 text-sm bg-gray-50"
//             />
//           </div>

//           {/* Amount */}
//           <div className="col-span-3">
//             <label className="text-[13px] font-medium mb-1 block">Amount</label>
//             <input
//               readOnly
//               value={currency(getAmount(row))}
//               className="w-full border rounded px-3 py-2 text-sm bg-gray-50"
//             />
//           </div>

//           {/* Delete */}
//           <div className="col-span-1 text-right mt-[28px]">
//             <button
//               onClick={() => removeRow(row.id)}
//               className="text-red-500 text-lg cursor-pointer"
//             >
//               <ImBin />
//             </button>
//           </div>
//         </div>
//       ))}

//       <div className="flex justify-center my-4 w-full rounded border border-(--border100) overflow-hidden bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
//         <button onClick={addRow} className="text-primary font-medium text-sm cursor-pointer py-2.5">
//           + Add Row
//         </button>
//       </div>

//       <p className="text-sm text-right font-medium mt-2">
//         TOTAL COST : <span className="text-gray-500">{currency(total)}</span>
//       </p>
//     </div>
//   );
// }
