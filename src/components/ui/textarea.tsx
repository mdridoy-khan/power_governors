// import * as React from "react"

// import { cn } from "@/lib/utils"
// import { FieldLabel } from "./field"

// function Textarea({ label, required, className, type, ...props }: React.ComponentProps<"input"> & { label?: string, required?: boolean }) {
//   return (
//     <div>
//       {
//         label && (
//           <FieldLabel htmlFor="date-required" className="mb-2 uppercase">{label}{required && <span className="text-red-500">*</span>}</FieldLabel>
//         )
//       }
//       <textarea
//         data-slot="textarea"
//         className={cn(
//           "border-input placeholder:!text-sm !font-light placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
//           className
//         )}
//         {...props}
//       />
//     </div>
//   )
// }

// export { Textarea }


import * as React from "react";
import { cn } from "@/utils/cn";
import { FieldLabel } from "./field";
import ErrorText from "../shared/error-text";

interface TextareaProps
  extends React.ComponentProps<"textarea"> {
  label?: string;
  required?: boolean;
  error?: string;
}

function Textarea({
  label,
  required,
  className,
  error,
  ...props
}: TextareaProps) {
  return (
    <div>
      {label && (
        <FieldLabel className="mb-2 uppercase">
          {label}
          {required && <span className="text-red-500">*</span>}
        </FieldLabel>
      )}

      <textarea
        data-slot="textarea"
        className={cn(
          "border-input placeholder:!text-sm !font-light placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        {...props}
      />

      {error && (
        <ErrorText error={error} />
      )}
    </div>
  );
}

export { Textarea };
