import { cn } from "@/utils/cn";

// components/ProductImage.jsx
export default function ImagePreview({ src, wrapperClassName }: { src: string, wrapperClassName?: string }) {
    return (
        <div className={cn(" border border-dashed rounded-md overflow-hidden", wrapperClassName)}>
            <img
                src={src}
                alt="product"
                className="w-full h-full object-cover"
            />
        </div>
    );
}