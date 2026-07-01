import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/utils/cn";
import { FieldLabel } from "./field";
import ErrorText from "../shared/error-text";

export function DatePicker({
    label,
    required,
    buttonClassName,
    iconClassName,
    value,
    onChange,
    error,
}: {
    label?: string;
    required?: boolean;
    buttonClassName?: string;
    iconClassName?: string;
    value: Date | undefined;
    onChange: (value: any) => void;
    error?: string;
}) {
    // const [date, setDate] = React.useState<Date | undefined>();
    const [open, setOpen] = React.useState(false);

    return (
        <div>
            {
                label && <FieldLabel htmlFor="date-required" className="mb-2 uppercase">
                    {label}
                    {required && <span className="text-red-500">*</span>}
                </FieldLabel>
            }

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        className={cn(
                            "w-full justify-start rounded-sm border-[oklch(0.922 0 0)] aria-expanded:border-primary aria-expanded:bg-transparent hover:bg-transparent px-4 py-[21px] text-left text-sm !text-muted-foreground font-light hover:text-muted-foreground",
                            value && "!text-black",
                            buttonClassName
                        )}
                    >
                        <CalendarIcon className={cn("mr-2 h-4 w-4", iconClassName)} />
                        {value ? format(value, "PPP") : "Pick a date"}
                    </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={value}
                        onSelect={(selected) => {
                            onChange(selected);
                            setOpen(false); // 👈 CLOSE AFTER SELECT
                        }}
                        initialFocus
                    />
                </PopoverContent>
            </Popover>
            {
                error && <ErrorText error={error} />
            }
        </div>
    );
}
