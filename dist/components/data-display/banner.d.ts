import * as React from "react";
interface BannerProps extends React.ComponentProps<"div"> {
    variant?: "default" | "success" | "warning" | "error" | "info";
    onClose?: () => void;
    title?: string;
}
export declare function Banner({ variant, title, onClose, className, children, ...props }: BannerProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=banner.d.ts.map