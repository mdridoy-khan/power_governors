import { cn } from '@/utils/cn'
import { TabsList, TabsTrigger } from '@radix-ui/react-tabs'

export default function TabGroup({ options, containerClassName }: { options: { label: string, value: string }[], containerClassName?: string }) {
    return (
        <div className={cn("sticky top-0 border border-b-0 pb-4 px-4 bg-white rounded-t-sm", containerClassName)}>
            <TabsList className="flex  bg-white flex-wrap gap-4 lg:gap-6 rounded p-0 w-fit shadow-none">
                {options.map((option) => (
                    <TabsTrigger
                        value={option.value}
                        className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:border-t-none data-[state=active]:border-x-none py-3 cursor-pointer shadow-none! pb-1.5! pt-5!"
                    >
                        {option.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </div>
    )
}
