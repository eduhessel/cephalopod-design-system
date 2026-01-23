import * as React from "react";
import { Badge } from "@/components/data-display/badge";
interface StatusBadgeProps extends React.ComponentProps<typeof Badge> {
    status?: "success" | "warning" | "error" | "info" | "default";
}
export declare function StatusBadge({ status, className, children, ...props }: StatusBadgeProps): import("react/jsx-runtime").JSX.Element;
export declare function Tag({ className, ...props }: React.ComponentProps<typeof Badge>): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=badge-variants.d.ts.map