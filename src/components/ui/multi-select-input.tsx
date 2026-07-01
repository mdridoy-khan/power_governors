import { Check, ChevronsUpDown } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/utils/cn"
import { IoIosCloseCircleOutline } from "react-icons/io"
import { FieldLabel } from "./field"

type Option = {
  label: string
  value: string
  disabled?: boolean
}

interface Props {
  options: Option[]
  label?: string
  required?: boolean
  value?: string[] 
  onChange?: (selected: string[]) => void 
}

export default function SearchableMultiSelect({
  options,
  label = "Select",
  required,
  value = [], 
  onChange,
}: Props) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")

  // compute displayed selected options
  const selectedOptions = options.filter((o) => value.includes(o.value))

  const toggleValue = (val: string) => {
    let updated: string[]
    if (value.includes(val)) {
      updated = value.filter((v) => v !== val)
    } else {
      updated = [...value, val]
    }

    onChange?.(updated)
  }

  const filteredOptions = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {label && (
        <FieldLabel className="mb-2 uppercase">
          {label}
          {required && <span className="text-red-500">*</span>}
        </FieldLabel>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "justify-between text-muted-foreground hover:text-muted-foreground hover:bg-transparent font-light h-[44px] w-full",
              value.length > 0 && "text-black"
            )}
          >
            {value.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {selectedOptions.map((o) => (
                  <div
                    key={o.value}
                    className="flex items-center gap-1 bg-primary text-white px-2.5 py-1 rounded-sm"
                  >
                    <span>{o.label}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleValue(o.value)
                      }}
                    >
                      <IoIosCloseCircleOutline className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              label
            )}

            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-full p-0 min-w-auto w-[var(--radix-popover-trigger-width)]!">
          <Command>
            <CommandInput
              placeholder="Search options..."
              className="h-6 border-none!"
              value={search}
              onValueChange={setSearch}
            />

            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup>
              {filteredOptions.map((option) => {
                const isSelected = value.includes(option.value)

                return (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    disabled={option.disabled}
                    onSelect={() => toggleValue(option.value)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        isSelected ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option.label}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}




// import { Check, ChevronsUpDown } from "lucide-react"
// import * as React from "react"

// import { Button } from "@/components/ui/button"
// import {
//     Command,
//     CommandEmpty,
//     CommandGroup,
//     CommandInput,
//     CommandItem,
// } from "@/components/ui/command"
// import {
//     Popover,
//     PopoverContent,
//     PopoverTrigger,
// } from "@/components/ui/popover"
// import { cn } from "@/utils/cn"
// import { IoIosCloseCircleOutline } from "react-icons/io"
// import { FieldLabel } from "./field"

// type Option = {
//     label: string
//     value: string
//     disabled?: boolean
// }

// export default function SearchableMultiSelect({
//     options,
//     label = "Select",
//     required,
// }: {
//     options: Option[]
//     label?: string
//     required?: boolean
// }) {
//     const [open, setOpen] = React.useState(false)
//     const [values, setValues] = React.useState<string[]>([])

//     const toggleValue = (val: string) => {
//         setValues((prev) =>
//             prev.includes(val)
//                 ? prev.filter((v) => v !== val)
//                 : [...prev, val]
//         )
//     }

//     // const selectedLabels = options
//     //     .filter((o) => values.includes(o.value))
//     //     .map((o) => o.label)

//     return (
//         <div>
//             {label && (
//                 <FieldLabel className="mb-2 uppercase">
//                     {label}
//                     {required && <span className="text-red-500">*</span>}
//                 </FieldLabel>
//             )}

//             <Popover open={open} onOpenChange={setOpen}>
//                 <PopoverTrigger asChild>
//                     <Button
//                         variant="outline"
//                         role="combobox"
//                         aria-expanded={open}
//                         className={cn(
//                             "justify-between text-muted-foreground hover:text-muted-foreground  hover:bg-transparent font-light h-[44px] w-full",
//                             values.length > 0 && "text-black"
//                         )}
//                     >
//                         {values.length > 0
//                             ? (
//                                 <div className="flex">
//                                     {
//                                         values.map((v, i) => (
//                                             <div key={i} className="mr-2 text-black bg-primary pl-4 pr-2.5 py-1 rounded-sm text-white flex gap-2 items-center">
//                                                 <span>{options.find((o) => o.value === v)?.label}</span>
//                                                 <button onClick={(e) => {
//                                                     e.stopPropagation()
//                                                     toggleValue(v)
//                                                 }}>
//                                                     <IoIosCloseCircleOutline className="h-5! w-5!" />
//                                                 </button>
//                                             </div>
//                                         ))
//                                     }
//                                 </div>
//                             )
//                             : label}

//                         <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0" />
//                     </Button>
//                 </PopoverTrigger>

//                 <PopoverContent className="w-full p-0 min-w-auto w-[var(--radix-popover-trigger-width)]!">
//                     <Command>
//                         <CommandInput
//                             placeholder="Search options..."
//                             className="h-6 border-none!"
//                         />

//                         <CommandEmpty>No results found.</CommandEmpty>

//                         <CommandGroup>
//                             {options.map((option) => {
//                                 const isSelected = values.includes(option.value)

//                                 return (
//                                     <CommandItem
//                                         key={option.value}
//                                         value={option.label}
//                                         disabled={option.disabled}
//                                         onSelect={() => toggleValue(option.value)}
//                                     >
//                                         <Check
//                                             className={cn(
//                                                 "mr-2 h-4 w-4",
//                                                 isSelected ? "opacity-100" : "opacity-0"
//                                             )}
//                                         />
//                                         {option.label}
//                                     </CommandItem>
//                                 )
//                             })}
//                         </CommandGroup>
//                     </Command>
//                 </PopoverContent>
//             </Popover>
//         </div>
//     )
// }
