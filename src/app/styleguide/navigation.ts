export interface NavItem {
    name: string;
    href: string;
}

export interface NavSection {
    title: string;
    items: NavItem[];
}

export const navigation: NavSection[] = [
    {
        title: "Foundation",
        items: [
            { name: "Design Tokens", href: "/styleguide" },
        ],
    },
    {
        title: "Components",
        items: [
            { name: "Toast", href: "/styleguide/components/toast" },
            { name: "Tooltip", href: "/styleguide/components/tooltip" },
            { name: "Dialog", href: "/styleguide/components/dialog" },
            { name: "Popover", href: "/styleguide/components/popover" },
            { name: "Dropdown Menu", href: "/styleguide/components/dropdown-menu" },
            { name: "Drawer", href: "/styleguide/components/drawer" },
            { name: "Command", href: "/styleguide/components/command" },
            { name: "Notification", href: "/styleguide/components/notification" },
            { name: "Avatar", href: "/styleguide/components/avatar" },
            { name: "Badge", href: "/styleguide/components/badge" },
            { name: "Banner", href: "/styleguide/components/banner" },
            { name: "Data Table", href: "/styleguide/components/data-table" },
            { name: "Divider", href: "/styleguide/components/divider" },
            { name: "Kbd", href: "/styleguide/components/kbd" },
            { name: "Progress", href: "/styleguide/components/progress" },
            { name: "Rating", href: "/styleguide/components/rating" },
            { name: "Accordion", href: "/styleguide/components/accordion" },
            { name: "Tabs", href: "/styleguide/components/tabs" },
            { name: "Breadcrumb", href: "/styleguide/components/breadcrumb" },
            { name: "Pagination", href: "/styleguide/components/pagination" },
            { name: "Segmented Control", href: "/styleguide/components/segmented-control" },
            { name: "Stepper", href: "/styleguide/components/stepper" },
            { name: "Button Variants", href: "/styleguide/components/button-variants" },
            { name: "Color Picker", href: "/styleguide/components/color-picker" },
            { name: "Date Picker", href: "/styleguide/components/date-picker" },
            { name: "Digit Input", href: "/styleguide/components/digit-input" },
            { name: "File Upload", href: "/styleguide/components/file-upload" },
            { name: "Sidebar", href: "/styleguide/components/sidebar" },
            { name: "Hint", href: "/styleguide/components/hint" },
        ],
    },
];
