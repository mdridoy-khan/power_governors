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
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/utils/cn"
import { FieldLabel } from "./field"

export default function SearchableSelect({ options, label = "Select", required, onChange, value }: { options: any[], label?: string, required?: boolean, onChange?: any, value?: any }) {
    const [open, setOpen] = React.useState(false)

    return (
        <div>
            {
                label && <FieldLabel htmlFor="date-required" className="mb-2 uppercase">{label}{required && <span className="text-red-500">*</span>}</FieldLabel>
            }
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className={cn("justify-between text-muted-foreground hover:text-muted-foreground hover:bg-transparent font-light h-[44px] w-full border-input! aria-expanded:border-primary", value && "text-black hover:text-muted-black")}
                    >
                        {value
                            ? options.find((o) => o.value === value)?.label
                            : label}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    style={{
                        width: "var(--radix-popover-trigger-width)",
                        position: "relative"
                    }}
                >
                    <Command >
                        <CommandInput placeholder="Search options..." className="h-6! border-none!" />
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => (
                                <CommandItem
                                    key={option.value}
                                    value={option.label}
                                    disabled={option.disabled}
                                    onSelect={() => {
                                        // setValue(option.value)
                                        setOpen(false)
                                        onChange(option.value)
                                    }}
                                >
                                    <Check
                                        className={cn(
                                            "mr-2 h-4 w-4",
                                            value === option.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                    {option.label}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    )
}
