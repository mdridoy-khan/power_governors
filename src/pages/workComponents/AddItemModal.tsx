import React, { useEffect, useState } from "react";
import { useForm, useFieldArray, Controller, useWatch } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImBin } from "react-icons/im";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Check, X, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Customer } from "@/types/customer";

const TAG_OPTIONS = ["VIP", "Regular", "Wholesale", "Retail"];

const PRODUCT_OPTIONS = [
  { label: "Basic Product", price: 100 },
  { label: "Premium Product", price: 5500 },
];

interface ServiceItem {
  product: string;
  quantity: number;
  price: number;
  amount: number;
}

interface ProductItem {
  product: string;
  quantity: number;
  price: number;
  amount: number;
}

interface FormValues {
  customer_id: string;
  isAddingNewCustomer: boolean;
  firstName: string;
  lastName: string;
  mobile: string;
  customerType: string;
  companyName: string;
  email: string;
  country: string;
  city: string;
  tags: string[];
  number_plate: string;
  make: string;
  model: string;
  year_of_manufacture: string;
  chassis_number: string;
  engine_size: string;
  service: string;
  description: string;
  service_items: ServiceItem[];
  product_items: ProductItem[];
  discount_percentage: number;
  vat_percentage: number;
  portal: string;
}

interface AddItemModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  addTab: string | null;
  onSave?: (data?: any) => void;
}

export default function AddItemModal({
  isOpen,
  onOpenChange,
  addTab,
  onSave,
}: AddItemModalProps) {
  const axios = useAuthAxios();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tagsPopoverOpen, setTagsPopoverOpen] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      customer_id: "",
      isAddingNewCustomer: false,
      firstName: "",
      lastName: "",
      mobile: "",
      customerType: "individual",
      companyName: "",
      email: "",
      country: "",
      city: "",
      tags: [],
      number_plate: "",
      make: "",
      model: "",
      year_of_manufacture: "",
      chassis_number: "",
      engine_size: "",
      service: "",
      description: "",
      service_items: [],
      product_items: [],
      discount_percentage: 0,
      vat_percentage: 0,
      portal: "no",
    },
  });

  const {
    fields: serviceFields,
    append: appendService,
    remove: removeService,
  } = useFieldArray({
    control,
    name: "service_items",
  });

  const {
    fields: productFields,
    append: appendProduct,
    remove: removeProduct,
  } = useFieldArray({
    control,
    name: "product_items",
  });

  const watchIsAddingNewCustomer = watch("isAddingNewCustomer");
  const watchCustomerType = watch("customerType");
  const watchServiceItems = useWatch({ control, name: "service_items" }) || [];
  const watchProductItems = useWatch({ control, name: "product_items" }) || [];
  const watchDiscountPercentage = watch("discount_percentage") || 0;
  const watchVatPercentage = watch("vat_percentage") || 0;

  const subtotal = [...watchServiceItems, ...watchProductItems].reduce(
    (acc, item) => acc + (Number(item.quantity) * Number(item.price) || 0),
    0,
  );
  const discountAmount = subtotal * (Number(watchDiscountPercentage) / 100);
  const vatAmount =
    (subtotal - discountAmount) * (Number(watchVatPercentage) / 100);
  const totalAmount = subtotal - discountAmount + vatAmount;

  useEffect(() => {
    if (isOpen) {
      const fetchCustomers = async () => {
        try {
          setLoadingCustomers(true);
          const res = await axios.get("/customers");
          setCustomers(res?.data?.data?.data || []);
        } catch (err) {
          console.error("Error fetching customers:", err);
        } finally {
          setLoadingCustomers(false);
        }
      };
      fetchCustomers();
    } else {
      reset();
    }
  }, [isOpen, axios, reset]);

  const onSubmit = async (data: FormValues) => {
    try {
      setIsSubmitting(true);
      const toNumber = (value: any) => Number(Number(value).toFixed(2));

      const payload = {
        isAddingNewCustomer: data.isAddingNewCustomer,
        ...(data.isAddingNewCustomer
          ? {
              fname: data.firstName,
              lname: data.lastName,
              mobile: data.mobile,
              customer_type: data.customerType,
              company_name: data.companyName,
              email: data.email,
              country: data.country,
              city: data.city,
              tags: data.tags,
              send_portal: data.portal === "yes" ? 1 : 0,
            }
          : { customer_id: Number(data.customer_id) }),
        number_plate: data.number_plate,
        make: data.make,
        model: data.model,
        year_of_manufacture: data.year_of_manufacture,
        chassis_number: data.chassis_number,
        engine_size: data.engine_size,
        service: data.service,
        description: data.description,
        service_items: data.service_items.map((item) => ({
          product: item.product,
          quantity: toNumber(item.quantity),
          price: toNumber(item.price),
          amount: toNumber(item.quantity) * toNumber(item.price),
        })),
        product_items: data.product_items.map((item) => ({
          product: item.product,
          quantity: toNumber(item.quantity),
          price: toNumber(item.price),
          amount: toNumber(item.quantity) * toNumber(item.price),
        })),
        subtotal: toNumber(subtotal),
        discount_percentage: toNumber(data.discount_percentage),
        discount_amount: toNumber(discountAmount),
        vat_percentage: toNumber(data.vat_percentage),
        vat_amount: toNumber(vatAmount),
        total_amount: toNumber(totalAmount),
      };

      const endpoint = addTab === "Quotation" ? "/quotations" : "/bookings";
      const res = await axios.post(endpoint, payload);
      console.log("Success:", res.data);
      onOpenChange(false);
      onSave?.(res?.data?.data || res?.data);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className="
        modal_wrapper flex flex-col 
        p-0
        max-h-[90vh] 
        max-w-[95vw] sm:max-w-[650px] lg:min-w-[650px]
        shadow-[1px_1px_7px_rgba(154,154,204,0.1)] 
        border border-(--border100)"
      >
        <DialogHeader className="shrink-0 border-b border-(--border100) bg-white pb-1.5 ">
          <DialogTitle className="text-base sm:text-lg text-black">
            Add New {addTab === "Quotation" ? "Quotation" : "Booking"}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex-1 flex flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto scrollbar-hide  pb-0">
            <div className="space-y-5 sm:space-y-6">
              {/* CUSTOMER INFORMATION */}
              <div className="shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 sm:p-5 rounded bg-white">
                <h3 className="text-sm font-semibold mb-4 text-gray-700">
                  CUSTOMER INFORMATION
                </h3>

                {!watchIsAddingNewCustomer ? (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium block mb-1">
                        Customer *
                      </label>
                      <Controller
                        name="customer_id"
                        control={control}
                        rules={{ required: !watchIsAddingNewCustomer }}
                        render={({ field }) => (
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <SelectTrigger className="w-full cursor-pointer rounded border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                              <SelectValue
                                placeholder={
                                  loadingCustomers
                                    ? "Loading..."
                                    : "Select customer"
                                }
                              />
                            </SelectTrigger>
                            <SelectContent>
                              {customers.map((customer) => (
                                <SelectItem
                                  className="cursor-pointer"
                                  key={customer.id}
                                  value={String(customer.id)}
                                >
                                  {customer.fname} {customer.lname}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.customer_id && (
                        <p className="text-xs text-red-500 mt-1">
                          Please select a customer
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setValue("isAddingNewCustomer", true)}
                      className="text-sm font-medium text-primary hover:underline cursor-pointer"
                    >
                      Add New
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium block mb-1">
                          First Name
                        </label>
                        <Input
                          {...register("firstName", {
                            required: watchIsAddingNewCustomer,
                          })}
                          className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-1">
                          Last Name
                        </label>
                        <Input
                          {...register("lastName", {
                            required: watchIsAddingNewCustomer,
                          })}
                          className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium block mb-1">
                        Mobile
                      </label>
                      <Input
                        {...register("mobile", {
                          required: watchIsAddingNewCustomer,
                        })}
                        className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium block mb-1">
                        Customer Type
                      </label>
                      <Controller
                        name="customerType"
                        control={control}
                        render={({ field }) => (
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <SelectTrigger className="w-full rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="individual">
                                Individual
                              </SelectItem>
                              <SelectItem value="company">Company</SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      />
                    </div>

                    {watchCustomerType === "company" && (
                      <div>
                        <label className="text-sm font-medium block mb-1">
                          Company Name
                        </label>
                        <Input
                          {...register("companyName")}
                          className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                        />
                      </div>
                    )}

                    <div>
                      <label className="text-sm font-medium block mb-1">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        {...register("email")}
                        className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium block mb-1">
                          Country (Optional)
                        </label>
                        <Input
                          {...register("country")}
                          className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-1">
                          City (Optional)
                        </label>
                        <Input
                          {...register("city")}
                          className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Tags
                      </label>
                      <Controller
                        name="tags"
                        control={control}
                        render={({ field }) => (
                          <div className="space-y-2">
                            <Popover
                              open={tagsPopoverOpen}
                              onOpenChange={setTagsPopoverOpen}
                            >
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-start min-h-10 h-auto px-3 py-2 text-left font-normal flex-wrap gap-2 rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                                >
                                  {field.value?.length > 0 ? (
                                    field.value.map((tag: string) => (
                                      <Badge
                                        key={tag}
                                        variant="secondary"
                                        className="flex items-center gap-1 px-2 py-0.5 bg-secondary text-white"
                                      >
                                        {tag}
                                        <X
                                          className="h-3 w-3 cursor-pointer hover:text-destructive"
                                          onMouseDown={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();

                                            const updatedTags = (
                                              field.value || []
                                            ).filter((t: string) => t !== tag);

                                            field.onChange(updatedTags);
                                          }}
                                        />
                                      </Badge>
                                    ))
                                  ) : (
                                    <span className="text-muted-foreground">
                                      Add tags...
                                    </span>
                                  )}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                                <Command>
                                  <CommandList>
                                    <CommandEmpty>No tag found.</CommandEmpty>
                                    <CommandGroup>
                                      {TAG_OPTIONS.map((tag) => {
                                        const isSelected =
                                          field.value?.includes(tag);
                                        return (
                                          <CommandItem
                                            key={tag}
                                            value={tag}
                                            onSelect={(currentValue) => {
                                              const isSelected =
                                                field.value?.includes(
                                                  currentValue,
                                                );

                                              const newValue = isSelected
                                                ? field.value.filter(
                                                    (t: string) =>
                                                      t !== currentValue,
                                                  )
                                                : [
                                                    ...(field.value || []),
                                                    currentValue,
                                                  ];

                                              field.onChange(newValue);
                                            }}
                                            className="cursor-pointer"
                                          >
                                            <div className="flex-1">{tag}</div>
                                            {isSelected && (
                                              <Check className="h-4 w-4 opacity-70" />
                                            )}
                                          </CommandItem>
                                        );
                                      })}
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                          </div>
                        )}
                      />
                      <button
                        type="button"
                        onClick={() => setValue("isAddingNewCustomer", false)}
                        className="text-sm font-medium text-primary hover:underline mt-2 cursor-pointer"
                      >
                        Select From List
                      </button>
                    </div>

                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Portal
                      </label>
                      <Controller
                        name="portal"
                        control={control}
                        render={({ field }) => (
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="flex items-center gap-6"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="yes" id="portal-yes" />
                              <Label
                                htmlFor="portal-yes"
                                className="font-normal cursor-pointer"
                              >
                                Yes
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="no" id="portal-no" />
                              <Label
                                htmlFor="portal-no"
                                className="font-normal cursor-pointer"
                              >
                                No
                              </Label>
                            </div>
                          </RadioGroup>
                        )}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* VEHICLE INFORMATION */}
              <div className="shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 sm:p-5 rounded bg-white">
                <h3 className="text-sm font-semibold mb-3">
                  VEHICLE INFORMATION
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Number Plate / Registration *
                    </label>
                    <Input
                      {...register("number_plate", { required: true })}
                      placeholder="e.g. KDA 123A"
                      className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Make *
                    </label>
                    <Controller
                      name="make"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className="rounded w-full shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
                            <SelectValue placeholder="Select make" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Toyota">Toyota</SelectItem>
                            <SelectItem value="Nissan">Nissan</SelectItem>
                            <SelectItem value="Mazda">Mazda</SelectItem>
                            <SelectItem value="Honda">Honda</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Model *
                    </label>
                    <Controller
                      name="model"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className="rounded w-full shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
                            <SelectValue placeholder="Select model" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Corolla">Corolla</SelectItem>
                            <SelectItem value="Note">Note</SelectItem>
                            <SelectItem value="CX-5">CX-5</SelectItem>
                            <SelectItem value="Civic">Civic</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Year Of Manufacture
                    </label>
                    <Input
                      {...register("year_of_manufacture")}
                      placeholder="Enter Year"
                      className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium block mb-1">
                      VIN / Chassis Number
                    </label>
                    <Input
                      {...register("chassis_number")}
                      placeholder="Number"
                      className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium block mb-1">
                      Engine Size
                    </label>
                    <Input
                      {...register("engine_size")}
                      placeholder="e.g. 1800cc"
                      className="rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)"
                    />
                  </div>
                </div>
              </div>

              {/* SERVICE INFORMATION */}
              <div className="shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 sm:p-5 rounded bg-white">
                <h3 className="text-sm font-semibold mb-3">
                  SERVICE INFORMATION
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:gap-5">
                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Select Service
                    </label>
                    <Controller
                      name="service"
                      control={control}
                      render={({ field }) => (
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <SelectTrigger className="rounded w-full shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
                            <SelectValue placeholder="Select service type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Full Service">
                              Full Service
                            </SelectItem>
                            <SelectItem value="Oil Change">
                              Oil Change
                            </SelectItem>
                            <SelectItem value="Brake Service">
                              Brake Service
                            </SelectItem>
                            <SelectItem value="General Repairs">
                              General Repairs
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Description (Optional)
                    </label>
                    <textarea
                      {...register("description")}
                      className="mt-1 w-full rounded border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-3 min-h-[90px] sm:min-h-[100px] text-sm resize-y focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      placeholder="Enter description here..."
                    />
                  </div>
                </div>
              </div>

              {/* PRICING INFORMATION */}
              <div className="shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 sm:p-5 rounded bg-white">
                <h3 className="text-sm font-semibold mb-3">
                  PRICING INFORMATION
                </h3>
                <div className="space-y-6">
                  {/* Service Items */}
                  <div>
                    <span className="text-sm font-medium block mb-1.5">
                      Services Summary
                    </span>
                    <div className="border border-dashed border-gray-300 rounded p-3 sm:p-5 space-y-4">
                      {serviceFields.map((field, index) => (
                        <div
                          key={field.id}
                          className="grid grid-cols-12 gap-2 sm:gap-3 items-end border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                        >
                          <div className="col-span-12 sm:col-span-4">
                            <label className="text-xs block mb-1">
                              Service
                            </label>
                            <Input
                              {...register(
                                `service_items.${index}.product` as const,
                              )}
                              className="h-9 text-sm"
                            />
                          </div>
                          <div className="col-span-4 sm:col-span-2">
                            <label className="text-xs block mb-1">Qty</label>
                            <Input
                              type="number"
                              min={0}
                              onKeyDown={(e) => {
                                if (e.key === "-" || e.key === "e")
                                  e.preventDefault();
                              }}
                              {...register(
                                `service_items.${index}.quantity` as const,
                              )}
                              className="h-9 text-sm"
                            />
                          </div>
                          <div className="col-span-4 sm:col-span-3">
                            <label className="text-xs block mb-1">Price</label>
                            <Input
                              type="number"
                              min={0}
                              onKeyDown={(e) => {
                                if (e.key === "-" || e.key === "e")
                                  e.preventDefault();
                              }}
                              {...register(
                                `service_items.${index}.price` as const,
                              )}
                              className="h-9 text-sm"
                            />
                          </div>
                          <div className="col-span-3 sm:col-span-2">
                            <label className="text-xs block mb-1">Amount</label>
                            <div className="h-9 flex items-center px-2 bg-gray-50 border rounded text-sm text-gray-600">
                              {(
                                Number(watchServiceItems[index]?.quantity) *
                                  Number(watchServiceItems[index]?.price) || 0
                              ).toFixed(2)}
                            </div>
                          </div>
                          <div className="col-span-1 flex justify-center pb-1">
                            <button
                              type="button"
                              onClick={() => removeService(index)}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <ImBin size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                      <div className="text-center pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            appendService({
                              product: "",
                              quantity: 1,
                              price: 0,
                              amount: 0,
                            })
                          }
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          + Add Service
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Product Items */}
                  <div>
                    <span className="text-sm font-medium block mb-1.5">
                      Products Summary
                    </span>
                    <div className="border border-dashed border-gray-300 rounded p-3 sm:p-5 space-y-4">
                      {productFields.map((field, index) => (
                        <div
                          key={field.id}
                          className="grid grid-cols-12 gap-2 sm:gap-3 items-end border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                        >
                          <div className="col-span-12 sm:col-span-4">
                            <label className="text-xs block mb-1">
                              Product
                            </label>
                            <Controller
                              name={`product_items.${index}.product` as const}
                              control={control}
                              render={({ field }) => (
                                <Select
                                  onValueChange={(val) => {
                                    field.onChange(val);
                                    const prod = PRODUCT_OPTIONS.find(
                                      (p) => p.label === val,
                                    );
                                    if (prod) {
                                      setValue(
                                        `product_items.${index}.price`,
                                        prod.price,
                                      );
                                    }
                                  }}
                                  value={field.value}
                                >
                                  <SelectTrigger className="h-9 text-sm">
                                    <SelectValue placeholder="Select Product" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {PRODUCT_OPTIONS.map((item) => (
                                      <SelectItem
                                        key={item.label}
                                        value={item.label}
                                      >
                                        {item.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              )}
                            />
                          </div>
                          <div className="col-span-4 sm:col-span-2">
                            <label className="text-xs block mb-1">Qty</label>
                            <Input
                              type="number"
                              min={0}
                              onKeyDown={(e) => {
                                if (e.key === "-" || e.key === "e")
                                  e.preventDefault();
                              }}
                              {...register(
                                `product_items.${index}.quantity` as const,
                              )}
                              className="h-9 text-sm"
                            />
                          </div>
                          <div className="col-span-4 sm:col-span-3">
                            <label className="text-xs block mb-1">Price</label>
                            <Input
                              type="number"
                              min={0}
                              readOnly
                              {...register(
                                `product_items.${index}.price` as const,
                              )}
                              className="h-9 text-sm bg-gray-50"
                            />
                          </div>
                          <div className="col-span-3 sm:col-span-2">
                            <label className="text-xs block mb-1">Amount</label>
                            <div className="h-9 flex items-center px-2 bg-gray-50 border rounded text-sm text-gray-600">
                              {(
                                Number(watchProductItems[index]?.quantity) *
                                  Number(watchProductItems[index]?.price) || 0
                              ).toFixed(2)}
                            </div>
                          </div>
                          <div className="col-span-1 flex justify-center pb-1">
                            <button
                              type="button"
                              onClick={() => removeProduct(index)}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <ImBin size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                      <div className="text-center pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            appendProduct({
                              product: "",
                              quantity: 1,
                              price: 0,
                              amount: 0,
                            })
                          }
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          + Add Product
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Calculations Summary */}
                  <div className="mt-8 p-4 sm:p-6 border border-gray-100 rounded-lg bg-gray-50 space-y-4">
                    <div>
                      <label className="text-sm font-medium block mb-1">
                        Sub Total *
                      </label>
                      <Input
                        type="text"
                        placeholder="0"
                        className="text-right rounded"
                        value={subtotal?.toLocaleString()}
                        readOnly
                      />
                    </div>

                    <div className="grid grid-cols-1 items-center gap-4">
                      <div>
                        <label className="text-sm font-medium block mb-1">
                          Discount (0%)
                        </label>
                        {/* <Input

                          type="number"
                          placeholder="0"
                          className="text-right rounded"
                        /> */}
                        <Input
                          type="number"
                          min={0}
                          onKeyDown={(e) => {
                            if (e.key === "-" || e.key === "e")
                              e.preventDefault();
                          }}
                          {...register("discount_percentage")}
                          className="text-right rounded w-full"
                          placeholder="0"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 items-center gap-4">
                      <div>
                        <label className="text-sm font-medium block mb-1">
                          Vat (0%)
                        </label>
                        <Input
                          type="number"
                          min={0}
                          onKeyDown={(e) => {
                            if (e.key === "-" || e.key === "e")
                              e.preventDefault();
                          }}
                          {...register("vat_percentage")}
                          className="text-right rounded"
                          placeholder="0"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200 grid grid-cols-2 items-center">
                      <label className="text-base font-bold text-gray-900">
                        Total Amount
                      </label>
                      <div className="text-right text-lg font-bold text-primary">
                        {totalAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row justify-end gap-3 p-4 sm:p-6 border-t border-(--border100) bg-white">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="rounded w-full sm:w-auto order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary/90 rounded w-full sm:w-auto order-1 sm:order-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                `Save ${addTab === "Quotation" ? "Quotation" : "Booking"}`
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
