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
            { name: "Installation", href: "/styleguide/installation" },
            { name: "Design Tokens", href: "/styleguide" },
        ],
    },
    {
        title: "Actions",
        items: [
            { name: "Button", href: "/styleguide/components/button" },
            { name: "Button Variants", href: "/styleguide/components/button-variants" },
            { name: "Toggle", href: "/styleguide/components/toggle" },
            { name: "Toggle Group", href: "/styleguide/components/toggle-group" },
        ],
    },
    {
        title: "Data Display",
        items: [
            { name: "Accordion", href: "/styleguide/components/accordion" },
            { name: "Avatar", href: "/styleguide/components/avatar" },
            { name: "Badge", href: "/styleguide/components/badge" },
            { name: "Banner", href: "/styleguide/components/banner" },
            { name: "Card", href: "/styleguide/components/card" },
            { name: "Data Table", href: "/styleguide/components/data-table" },
            { name: "Kbd", href: "/styleguide/components/kbd" },
            { name: "Progress", href: "/styleguide/components/progress" },
            { name: "Rating", href: "/styleguide/components/rating" },
            { name: "Separator", href: "/styleguide/components/separator" },
            { name: "Stepper", href: "/styleguide/components/stepper" },
            { name: "Table", href: "/styleguide/components/table" },
            { name: "Tabs", href: "/styleguide/components/tabs" },
        ],
    },
    {
        title: "Feedback",
        items: [
            { name: "Alert", href: "/styleguide/components/alert" },
            { name: "Notification", href: "/styleguide/components/notification" },
            { name: "Skeleton", href: "/styleguide/components/skeleton" },
            { name: "Sonner", href: "/styleguide/components/sonner" },
        ],
    },
    {
        title: "Forms",
        items: [
            { name: "Calendar", href: "/styleguide/components/calendar" },
            { name: "Checkbox", href: "/styleguide/components/checkbox" },
            { name: "Color Picker", href: "/styleguide/components/color-picker" },
            { name: "Date Picker", href: "/styleguide/components/date-picker" },
            { name: "Digit Input", href: "/styleguide/components/digit-input" },
            { name: "File Upload", href: "/styleguide/components/file-upload" },
            { name: "Input", href: "/styleguide/components/input" },
            { name: "Label", href: "/styleguide/components/label" },
            { name: "Radio Group", href: "/styleguide/components/radio-group" },
            { name: "Segmented Control", href: "/styleguide/components/segmented-control" },
            { name: "Select", href: "/styleguide/components/select" },
            { name: "Slider", href: "/styleguide/components/slider" },
            { name: "Switch", href: "/styleguide/components/switch" },
            { name: "Textarea", href: "/styleguide/components/textarea" },
        ],
    },
    {
        title: "Navigation",
        items: [
            { name: "Breadcrumb", href: "/styleguide/components/breadcrumb" },
            { name: "Pagination", href: "/styleguide/components/pagination" },
            { name: "Sidebar", href: "/styleguide/components/sidebar" },
        ],
    },
    {
        title: "Overlay",
        items: [
            { name: "Command", href: "/styleguide/components/command" },
            { name: "Dialog", href: "/styleguide/components/dialog" },
            { name: "Drawer", href: "/styleguide/components/drawer" },
            { name: "Dropdown Menu", href: "/styleguide/components/dropdown-menu" },
            { name: "Popover", href: "/styleguide/components/popover" },
            { name: "Sheet", href: "/styleguide/components/sheet" },
            { name: "Tooltip", href: "/styleguide/components/tooltip" },
        ],
    },
    {
        title: "Typography",
        items: [
            { name: "Hint", href: "/styleguide/components/hint" },
        ],
    },
];
