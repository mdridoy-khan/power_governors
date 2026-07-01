export interface NavItemType {
    name: string;
    href?: string;
    icon?: React.ComponentType<{ size?: number }>;
    children?: NavItemType[];
}

export interface CategoryItemType {
    category: string;
}

export function isNavItem(
    data: NavItemType | CategoryItemType
): data is NavItemType {
    return "name" in data;
}
