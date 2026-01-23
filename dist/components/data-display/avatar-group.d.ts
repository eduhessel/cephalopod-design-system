import * as React from "react";
interface AvatarGroupProps extends React.ComponentProps<"div"> {
    max?: number;
    total?: number;
    size?: "sm" | "md" | "lg";
}
export declare function AvatarGroup({ children, max, total, size, className, ...props }: AvatarGroupProps): import("react/jsx-runtime").JSX.Element;
export declare function AvatarGroupCompact({ children, max, total, size, className, ...props }: AvatarGroupProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=avatar-group.d.ts.map