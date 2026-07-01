import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/utils/cn';
// import type { NavItem as NavItemType } from "@/types/side-bar";
import { isNavItem, type CategoryItemType, type NavItemType } from "@/types/sidebar";
import { useState } from "react";
import { HiChevronDown, HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { IoBriefcaseOutline, IoTicketOutline } from "react-icons/io5";
import { MdOutlineInsertChartOutlined } from "react-icons/md";
import { RiSearch2Line } from "react-icons/ri";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/black-logo.png";
import NavItem from "../root-layout/side-bar/nav-item";
// @ts-ignore

const menuSections: (NavItemType | CategoryItemType)[] = [
  {
    category: "GENERAL"
  }
  , {
    name: "Dashboard",
    icon: MdOutlineInsertChartOutlined,
    href: "/",
  },
  {
    category: "MAIN"
  },
  {
    name: "Workflow",
    icon: IoBriefcaseOutline,
    children: [
      { name: "Works", href: "/works" },
      { name: "Tasks", href: "/tasks" },
    ],
  },
  // {
  //   name: "Technicians",
  //   icon: PiWalletBold,
  //   href: "/technicians",
  // },
  {
    name: "Tickets",
    icon: IoTicketOutline,
    href: "/ticket",
  },
];

const locations = ['PACS - THIKA ROAD', 'PGL - HQ', 'PGL - MOMBASA', 'PGL - NGARA'];

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

const Sidebar = ({ isOpen, isCollapsed, toggleSidebar }: SidebarProps) => {
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string>('');

  const [openPopover, setOpenPopover] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;
  // location
  const [selected, setSelected] = useState('PGL - HQ');

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-20 bg-black/30 md:hidden" onClick={toggleSidebar} />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-30 scrollbar-hide  h-[calc(100vh-60px)] md:h-screen mt-16 md:mt-0 bg-white overflow-y-scroll text-white transition-all duration-300 ease-in-out",
          "md:static md:translate-x-0 border-r border-(--border100)",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          isCollapsed ? "w-20 md:w-20" : "w-56 md:w-60",
        )}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex h-16 items-center justify-center border-r border-(--border100) border-b"
        >
          <img
            src={logo}
            alt="logo"
            className={cn(
              "object-contain transition-all",
              isCollapsed ? "h-8 w-8" : "h-8 w-auto",
            )}
          />
        </Link>

        {/* Search bar */}
        {!isCollapsed && (
          <div
            // className="relative hidden md:block"
            className={`lg:hidden relative ${isCollapsed ? 'p-4 pb-0' : 'p-5 pb-0'}`}
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-transparent focus-within:bg-white focus-within:border-primary focus-within:shadow-sm hover:bg-gray-50 transition-all">
              <RiSearch2Line size={18} color="#8a94a6" />
              <input
                type="search"
                placeholder="Search..."
                className="bg-transparent border-none! outline-none text-sm placeholder:text-gray w-48 lg:w-64"
                aria-label="Search dashboard"
              />
            </div>
          </div>
        )}

        {/* Company Info */}
        {!isCollapsed && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className={`xl:hidden ${isCollapsed ? 'p-4 pb-0' : 'p-5 pb-0'}`}>
                <div className="rounded-[5px] py-1 px-2 relative z-30 bg-white border border-(--border100) cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/20 text-primary">
                      <HiOutlineClipboardDocumentList size={16} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-(--slateV)">
                        POWER GOVERNORS LIMITED
                      </p>

                      <p className="mt-0.5 text-[12px] font-medium text-primary">
                        {selected}
                      </p>
                    </div>

                    <HiChevronDown size={14} className="text-slate-500" />
                  </div>
                </div>
              </div>
            </DropdownMenuTrigger>

            {/* DROPDOWN LIST */}
            <DropdownMenuContent align="start" className="w-57.5 p-1 mx-5">
              {locations.map((item, index) => (
                <DropdownMenuItem
                  key={index}
                  onClick={() => setSelected(item)}
                  className={`flex items-center gap-2 text-[12px] cursor-pointer ${selected === item ? 'bg-muted font-medium' : ''
                    }`}
                >
                  <HiOutlineClipboardDocumentList size={14} />
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* Navigation */}
        <nav
          className={`flex-1 overflow-y-auto ${isCollapsed ? "p-4" : "p-5"}`}
        >
          <div className="space-y-2">
            {menuSections?.map((section: NavItemType | CategoryItemType, index) => (
              <div key={isNavItem(section) ? section.name : section.category}>
                {isCollapsed ? (
                  <>
                    {isNavItem(section) && (
                      <Popover
                        open={openPopover === section.name}
                        onOpenChange={(open) =>
                          setOpenPopover(open ? section.name : null)
                        }
                      >
                        <PopoverTrigger asChild>
                          <NavLink
                            className={cn(
                              "mb-2 flex h-10 w-full items-center justify-center text-(--grayV) rounded hover:bg-primary hover:text-white cursor-pointer"
                            )}
                            to={section.href as string}
                          >
                            {/* @ts-ignore */}
                            <section.icon size={18} />
                          </NavLink>
                        </PopoverTrigger>

                        {section.children && (
                          <PopoverContent
                            side="right"
                            align="start"
                            className="w-48 bg-slate-800 text-white p-2"
                          >
                            <div className="mb-2 border-b border-slate-700 px-3 py-1 text-sm font-medium">
                              {section.name}
                            </div>

                            {section.children.map((item: any) => (
                              <Link
                                key={item.name}
                                to={item.href as string}
                                onClick={() => setOpenPopover(null)}
                                className={cn(
                                  "flex items-center gap-3 px-3 py-1.5 rounded-md text-sm transition-colors mb-1",
                                  isActive(item.href as string)
                                    ? "bg-primary/20 text-primary font-medium"
                                    : "hover:bg-slate-700"
                                )}
                              >
                                <span>{item.name}</span>
                              </Link>
                            ))}
                          </PopoverContent>
                        )}
                      </Popover>
                    )}
                  </>
                ) : (
                  <NavItem
                    item={section}
                    expandedMenus={expandedMenus}
                    setExpandedMenus={setExpandedMenus}
                  />
                )}
              </div>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
