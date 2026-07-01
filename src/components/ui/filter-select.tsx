import SelectInput from "./select-input";

type Props = {
  options: { value: string; label: string }[]
  label: string
  value: string
  onChange: (value: string) => void
}

export default function FilterSelect({ options, label, value, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <p className="text-sm text-muted-foreground">
        {label}
      </p>
      <SelectInput
        triggerClassName="!border-primary !text-primary rounded-[3px] !h-8 w-[105px]"
        iconClassName="text-primary"
        options={options}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}