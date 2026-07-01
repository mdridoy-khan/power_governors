// import { cn } from "@/lib/utils";
// import { ChevronDown, ChevronRight } from "lucide-react";
// import React from "react";
// import { NavLink } from "react-router-dom";
// import NavCategory from "./nav-category";
// import { isNavItem, type CategoryItemType, type NavItemType } from "@/types/sidebar";


// interface SidebarItemProps {
//     item: NavItemType | CategoryItemType;
//     depth?: number;
//     expandedMenus: string;
//     setExpandedMenus: any;
// }

// const NavItem: React.FC<SidebarItemProps> = ({ item, depth = 0, expandedMenus, setExpandedMenus }) => {
//     if (!isNavItem(item)) {
//         return <NavCategory title={item.category} />
//     }

//     const hasChildren = !!item.children?.length;
//     const Icon = item.icon;

//     const paddingLeft = 16 + depth * 11;
//     // const paddingRight = 16 + depth * 25;
//     return (
//         <>
//             <div>

//                 {/* Item row */}
//                 <div
//                     onClick={() => hasChildren ? setExpandedMenus(expandedMenus === item?.name ? "" : item?.name) : setExpandedMenus("")}
//                     className={`
//           flex justify-between items-center py-2 px-2 cursor-pointer 
//           text-grey-900 text-black hover:text-black  hover:bg-gray-100 rounded-sm
//           `}
//                 //   ${depth === 0 ? "hover:bg-gray-100" : " duration-300 transition-all hover:translate-x-2"}

//                 >
//                     {/* Use Link only if there is no submenu */}
//                     {!hasChildren ? (
//                         <>
//                             <NavLink
//                                 to={item.href || "#"}
//                                 className={({ isActive }) => cn("text-sm flex  font-medium items-center gap-2", isActive ? "text-primary " : "")}
//                                 onClick={e => e.stopPropagation()}
//                                 style={depth !== 0 ? { paddingLeft } : {}}
//                             >
//                                 {Icon && <Icon size={18} />}
//                                 {item.name}
//                             </NavLink>
//                         </>
//                     ) : (
//                         <>
//                             <div
//                                 // style={{ paddingLeft, paddingRight }}
//                                 className="flex items-center gap-2">
//                                 {Icon && <Icon size={18} />}
//                                 <span className="text-sm font-medium">{item.name}</span>
//                             </div>
//                         </>
//                     )}

//                     {hasChildren && (
//                         expandedMenus === item.name ? <ChevronDown size={14} /> : <ChevronRight size={14} />
//                     )}
//                 </div>

//                 {/* Render children recursively */}
//                 {hasChildren && expandedMenus === item.name && (
//                     <div className="">
//                         {item.children!.map((child: any, i: number) => (
//                             <NavItem key={i} item={child} depth={depth + 1} expandedMenus={expandedMenus} setExpandedMenus={setExpandedMenus} />
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </>
//     );
// };

// export default NavItem;



import { cn } from "@/utils/cn";
import { ChevronDown, ChevronRight } from "lucide-react";
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import NavCategory from "./nav-category";
import {
    isNavItem,
    type CategoryItemType,
    type NavItemType,
} from "@/types/sidebar";

interface SidebarItemProps {
    item: NavItemType | CategoryItemType;
    depth?: number;
    expandedMenus: string;
    setExpandedMenus: (name: string) => void;
}

const NavItem: React.FC<SidebarItemProps> = ({
    item,
    depth = 0,
    expandedMenus,
    setExpandedMenus,
}) => {
    const location = useLocation();

    // If category header
    if (!isNavItem(item)) {
        return <NavCategory title={item.category} />;
    }

    const hasChildren = !!item.children?.length;
    const Icon = item.icon;

    const paddingLeft = 16 + depth * 11;

    /**
     * 🔹 Check if any child route matches current URL
     */
    const isChildActive = (children?: NavItemType[]): boolean => {
        if (!children) return false;

        return children.some((child) => {
            if (child.href && location.pathname.startsWith(child.href)) {
                return true;
            }

            if (child.children) {
                return isChildActive(child.children);
            }

            return false;
        });
    };

    /**
     * 🔹 Determine if menu should expand
     */
    const shouldExpand =
        expandedMenus === item.name || isChildActive(item.children);

    /**
     * 🔹 Toggle expand manually
     */
    const handleToggle = () => {
        if (!hasChildren) return;

        setExpandedMenus(shouldExpand ? "" : item.name);
    };

    return (
        <div>
            {/* Item row */}
            <div
                onClick={handleToggle}
                className="flex justify-between items-center cursor-pointer 
        text-grey-900 text-black hover:text-black hover:bg-gray-100 rounded-sm"
            >
                {!hasChildren ? (
                    <NavLink
                        to={item.href || "#"}
                        end
                        className={({ isActive }) =>
                            cn(
                                "text-sm flex font-medium items-center gap-2 w-full  py-2 lg:px-2   ",
                                isActive ? "text-primary" : ""
                            )
                        }
                        onClick={(e) => e.stopPropagation()}
                        style={depth !== 0 ? { paddingLeft } : {}}
                    >
                        {Icon && <Icon size={18} />}
                        {item.name}
                    </NavLink>
                ) : (
                    <div
                        className="flex items-center gap-2 py-2 px-2"
                        style={depth !== 0 ? { paddingLeft } : {}}
                    >
                        {Icon && <Icon size={18} />}
                        <span className="text-sm font-medium">{item.name}</span>
                    </div>
                )}

                {/* Chevron */}
                {hasChildren &&
                    (shouldExpand ? (
                        <ChevronDown size={14} className="mr-2" />
                    ) : (
                        <ChevronRight size={14} className="mr-2" />
                    ))}
            </div>

            {/* Children */}
            {hasChildren && shouldExpand && (
                <div className="ml-2">
                    {item.children!.map((child, i) => (
                        <NavItem
                            key={i}
                            item={child}
                            depth={depth + 1}
                            expandedMenus={expandedMenus}
                            setExpandedMenus={setExpandedMenus}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default NavItem;
