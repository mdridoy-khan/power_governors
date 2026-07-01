import type { CategoryItemType, NavItemType } from '@/types/sidebar';
import type { ReactNode } from 'react';
import React, { createContext, useContext, useState } from 'react';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { TfiStatsUp } from 'react-icons/tfi';

/**
 * Context Type
 */
interface NavContextType {
    activeNav: string;
    setActiveNav: (nav: string) => void;
    navItems: any[];
}

/**
 * Provider Props
 */
interface NavProviderProps {
    children: ReactNode;
}

const navItems: Record<string, (NavItemType | CategoryItemType)[]> = {
    inventory: [
        // { category: 'Inventory Management' },
        // { name: 'Products', href: '/app/inventory/products', icon: FiShoppingCart },
        // {
        //     name: 'Inner Branch Transfer',
        //     href: '/app/inventory/inner-branch-transfer',
        //     icon: GoArrowSwitch,
        // },
        // {
        //     name: 'Stock Movement Logs',
        //     href: '/app/inventory/stock-movement-logs',
        //     icon: IoBarChartOutline,
        // },
        // { name: 'Suppliers', href: '/app/inventory/suppliers', icon: GrDeliver },
        // { name: 'Sales', href: '/app/inventory/sales', icon: MdOutlineSell },
        // { name: 'purchases', href: '/app/inventory/purchases', icon: SlHandbag },
    ],
    accounts: [
        { category: 'Accounts' },
        { name: 'Transaction', href: '/app/inventory/transactions', icon: IoDocumentTextOutline },
        { name: 'Chart', href: '/app/inventory/transactions-chart', icon: TfiStatsUp },
    ],
};

/**
 * Create Context
 */
const NavContext = createContext<NavContextType | undefined>(undefined);

/**
 * Provider
 */
export const NavContextProvider: React.FC<NavProviderProps> = ({ children }) => {
    const [activeNav, setActiveNavState] = useState<string>(
        localStorage.getItem('activeNav') || 'dashboard',
    );
    const setActiveNav = (nav: string) => {
        localStorage.setItem('activeNav', nav);
        setActiveNavState(nav);
    };
    return (
        <NavContext.Provider
            value={{
                activeNav,
                setActiveNav,
                navItems: navItems[activeNav] ? navItems[activeNav] : [],
            }}
        >
            {children}
        </NavContext.Provider>
    );
};

/**
 * Hook
 */
export const useNavContext = (): NavContextType => {
    const context = useContext(NavContext);
    if (!context) {
        throw new Error('useNav must be used within NavProvider');
    }
    return context;
};
