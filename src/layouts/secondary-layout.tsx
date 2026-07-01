import NavItem from "@/components/root-layout/side-bar/nav-item";
import { useNavContext } from "@/context/nav-context";
import { cn } from "@/utils/cn";
// import type { NavItem as NavItemType } from "@/types/side-bar";
import { isNavItem, type CategoryItemType, type NavItemType } from "@/types/sidebar";
import { useState } from "react";
import { IoMenuOutline } from "react-icons/io5";
import { Outlet } from "react-router-dom";

export default function SecondaryLayout() {
    const [isOpen, setIsOpen] = useState(false);
    const [expandedMenus, setExpandedMenus] = useState<string>("");
    const { navItems } = useNavContext();

    const toggleSidebar = () => setIsOpen((prev) => !prev);
    return (
        <div className="flex-1 overflow-y-auto bg-gray-50 p-4 lg:p-6 h-full flex flex-col lg:flex-row gap-6">
            {/* Toggle Sidebar Button */}
            <button
                type="button"
                aria-label={
                    !isOpen ? "Expand sidebar" : "Collapse sidebar"
                }
                onClick={() => {
                    toggleSidebar();
                }}
                className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center lg:hidden",
                    "bg-primary text-white hover:bg-primary/90 transition-colors",
                    "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 cursor-pointer",
                )}
            >
                <IoMenuOutline
                    size={18}
                    className={cn((!isOpen) && "rotate-180")}
                />
            </button>
            {isOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/30 md:hidden"
                    onClick={toggleSidebar}
                />
            )}
            {/* Sidebar */}
            {
                navItems.length > 0 && (
                    <aside
                        className={cn(
                            "z-30  scrollbar-hide fixed lg:sticky top-2 left-0 lg:left-0 lg:top-0 mt-16 md:mt-0 bg-white overflow-y-scroll text-white transition-all duration-300 ease-in-out min-w-62 p-4 lg:p-6 border rounded-sm lg:h-full",
                            "md:static md:translate-x-0 border-r border-(--border100)",
                            isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
                        )}
                    >

                        {/* Navigation */}
                        <nav
                            className={`flex-1 overflow-y-auto `}
                        >
                            <div className="space-y-2">
                                {navItems?.map((section: NavItemType | CategoryItemType) => (
                                    <>
                                        {
                                            <div key={isNavItem(section) ? section.name : section.category}>
                                                <>
                                                    {/* @ts-ignore */}
                                                    <NavItem item={section} expandedMenus={expandedMenus} setExpandedMenus={setExpandedMenus} />
                                                </>
                                            </div>
                                        }
                                    </>
                                ))}
                            </div>
                        </nav>
                    </aside>
                )
            }

            {/* Page Content */}
            <main className="flex-1 bg-gray-50 overflow-x-auto">
                <Outlet />
            </main>
        </div>
    )
}
