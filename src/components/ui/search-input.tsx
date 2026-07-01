import { cn } from "@/utils/cn";

export default function SearchInput({ placeholder, inputClassName, containerClassName }: { placeholder: string, inputClassName?: string, containerClassName?: string }) {
    return (
        <div className={cn("relative w-full md:w-xs", containerClassName)}>
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
            </div>
            <input type="text" id="input-group-1" className={cn("block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary", inputClassName)} placeholder={placeholder} />
        </div>
    )
}
