
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

// Type Definitions
type SubPermission = {
  name: string;
  read: boolean;
  write: boolean;
  edit: boolean;
};

type Category = {
  id: string;
  name: string;
  subCategoriesCount: number;
  read: boolean;
  write: boolean;
  edit: boolean;
  selected: boolean;
  subs: SubPermission[];
};

// Data Initialization with Requested Default States
const initialCategories: Category[] = [
  {
    id: "catalogue",
    name: "CATALOGUE",
    subCategoriesCount: 7,
    read: true,
    write: true,
    edit: false,
    selected: false, 
    subs: [
      { name: "Add Product", read: true, write: true, edit: false },
      { name: "Add Product via upload", read: true, write: true, edit: false },
      { name: "Complete Drafts", read: true, write: true, edit: false },
      { name: "View Listing Applications", read: true, write: true, edit: false },
      { name: "Improve Listing Quality", read: true, write: true, edit: false },
      { name: "Upload & Manage Videos", read: true, write: true, edit: false },
      { name: "Manage Product Videos", read: true, write: true, edit: false },
    ],
  },
  {
    id: "orders",
    name: "ORDERS",
    subCategoriesCount: 7,
    read: true,
    write: true,
    edit: false,
    selected: false,
    subs: [
      { name: "View Orders", read: true, write: true, edit: false },
      { name: "Create Order", read: true, write: true, edit: false },
      { name: "Cancel Order", read: true, write: true, edit: false },
      { name: "Update Order", read: true, write: true, edit: false },
      { name: "Export Orders", read: true, write: true, edit: false },
      { name: "View Order History", read: true, write: true, edit: false },
      { name: "Manage Returns", read: true, write: true, edit: false },
    ],
  },
  {
    id: "brands",
    name: "BRANDS",
    subCategoriesCount: 7,
    read: true,
    write: true,
    edit: false,
    selected: false,
    subs: [
      { name: "Add Brand", read: true, write: true, edit: false },
      { name: "Edit Brand", read: true, write: true, edit: false },
      { name: "Delete Brand", read: true, write: true, edit: false },
      { name: "View All Brands", read: true, write: true, edit: false },
      { name: "Manage Brand Images", read: true, write: true, edit: false },
      { name: "Brand Reports", read: true, write: true, edit: false },
      { name: "Link Products", read: true, write: true, edit: false },
    ],
  },
  {
    id: "b2b",
    name: "B2B",
    subCategoriesCount: 7,
    read: true,
    write: true,
    edit: false,
    selected: false,
    subs: [
      { name: "View B2B Clients", read: true, write: true, edit: false },
      { name: "Add B2B Client", read: true, write: true, edit: false },
      { name: "Approve B2B Requests", read: true, write: true, edit: false },
      { name: "Manage Pricing Tiers", read: true, write: true, edit: false },
      { name: "B2B Orders", read: true, write: true, edit: false },
      { name: "B2B Analytics", read: true, write: true, edit: false },
      { name: "Export B2B Data", read: true, write: true, edit: false },
    ],
  },
  {
    id: "inventory",
    name: "INVENTORY",
    subCategoriesCount: 7,
    read: true,
    write: true,
    edit: false,
    selected: false,
    subs: [
      { name: "View Inventory", read: true, write: true, edit: false },
      { name: "Add Stock", read: true, write: true, edit: false },
      { name: "Update Stock", read: true, write: true, edit: false },
      { name: "Low Stock Alerts", read: true, write: true, edit: false },
      { name: "Inventory Reports", read: true, write: true, edit: false },
      { name: "Manage Warehouses", read: true, write: true, edit: false },
      { name: "Adjust Inventory", read: true, write: true, edit: false },
    ],
  },
  {
    id: "reports",
    name: "REPORTS",
    subCategoriesCount: 7,
    read: true,
    write: true,
    edit: false,
    selected: false,
    subs: [
      { name: "Sales Report", read: true, write: true, edit: false },
      { name: "User Activity Report", read: true, write: true, edit: false },
      { name: "Product Performance", read: true, write: true, edit: false },
      { name: "Financial Summary", read: true, write: true, edit: false },
      { name: "Export Reports", read: true, write: true, edit: false },
      { name: "Custom Reports", read: true, write: true, edit: false },
      { name: "Schedule Reports", read: true, write: true, edit: false },
    ],
  },
];

export function PermissionsManager() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  // Handler for Main Module Checkbox
  const handleSelectedChange = (id: string, value: boolean) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, selected: value } : cat))
    );
  };

  // Handler for Main Permission Switches (Read/Write/Edit)
  const handleMainPermissionChange = (
    id: string,
    key: "read" | "write" | "edit",
    value: boolean
  ) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, [key]: value } : cat))
    );
  };

  // Handler for Sub-category Permission Checkboxes
  const handleSubPermissionChange = (
    catId: string,
    subIdx: number,
    key: "read" | "write" | "edit",
    value: boolean
  ) => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id === catId) {
          const newSubs = [...cat.subs];
          newSubs[subIdx] = { ...newSubs[subIdx], [key]: value };
          return { ...cat, subs: newSubs };
        }
        return cat;
      })
    );
  };

  return (
    <div className="w-full min-h-screen">
      <Accordion type="multiple" className="space-y-4">
        {categories.map((category) => (
          <AccordionItem
            key={category.id}
            value={category.id}
            className="bg-white border border-(--border100) rounded-md overflow-hidden"
          >

            <AccordionTrigger className="accordion_trigger_wrapper hover:no-underline hover:cursor-pointer">
              <div className="flex items-center w-full px-4 text-left">

                <div className="flex flex-1 min-w-0">
                  <Checkbox
                    checked={category.selected}
                    onCheckedChange={(checked) =>
                      handleSelectedChange(category.id, !!checked)
                    }
                    // Stop propagation so clicking checkbox doesn't toggle accordion
                    onClick={(e) => e.stopPropagation()}
                    className="h-4 w-4 mr-3 mt-1 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <div className="flex-1 min-w-[130px]">
                    <div className="text-[13px] font-semibold text-gray-800 truncate">
                      {category.name}
                    </div>
                    <div className="text-[11px] text-primary font-medium mt-0.5">
                      Show {category.subCategoriesCount} sub-categories
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 sm:gap-4 pl-4">
                  
                  {/* Read Column */}
                  <div className="flex flex-col items-center w-20">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Read
                    </span>
                    <Switch
                      checked={category.read}
                      onCheckedChange={(checked) =>
                        handleMainPermissionChange(category.id, "read", !!checked)
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-200"
                    />
                  </div>

                  {/* Write Column */}
                  <div className="flex flex-col items-center w-20">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Write
                    </span>
                    <Switch
                      checked={category.write}
                      onCheckedChange={(checked) =>
                        handleMainPermissionChange(category.id, "write", !!checked)
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="data-[state=checked]:bg-amber-500 data-[state=unchecked]:bg-gray-200"
                    />
                  </div>

                  {/* Edit Column */}
                  <div className="flex flex-col items-center w-20">
                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Edit
                    </span>
                    <Switch
                      checked={category.edit}
                      onCheckedChange={(checked) =>
                        handleMainPermissionChange(category.id, "edit", !!checked)
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="data-[state=checked]:bg-gray-500 data-[state=unchecked]:bg-gray-200"
                    />
                  </div>
                </div>
              </div>
            </AccordionTrigger>

            {/* Expanded Content Area */}
            <AccordionContent className="bg-white">
              {/* Indented container with connecting line aesthetic */}
              <div className="relative border-gray-100 divide-y divide-gray-100 space-y-1 border-t">
                {category.subs.map((sub, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-white px-4 py-3 "
                  >
                    {/* Sub-category*/}
                    <div className="flex-1 text-sm font-medium text-gray-700">
                      {sub.name}
                    </div>

                    {/* Permission Columns*/}
                    <div className="flex items-center gap-2 sm:gap-4">
                      
                      {/* Read Checkbox */}
                      <div className="w-20 flex justify-center">
                        <Checkbox
                          checked={sub.read}
                          onCheckedChange={(checked) =>
                            handleSubPermissionChange(category.id, index, "read", !!checked)
                          }
                          className="h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                      </div>

                      {/* Write Checkbox */}
                      <div className="w-20 flex justify-center">
                        <Checkbox
                          checked={sub.write}
                          onCheckedChange={(checked) =>
                            handleSubPermissionChange(category.id, index, "write", !!checked)
                          }
                          className="h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                      </div>

                      {/* Edit Checkbox */}
                      <div className="w-20 flex justify-center">
                        <Checkbox
                          checked={sub.edit}
                          onCheckedChange={(checked) =>
                            handleSubPermissionChange(category.id, index, "edit", !!checked)
                          }
                          className="h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="flex items-center justify-end">
        <button className="text-primary text-right mt-4 text-sm font-semibold cursor-pointer">Default Permissions</button>
      </div>
    </div>
  );
}
