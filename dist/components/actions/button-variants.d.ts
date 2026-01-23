import * as React from "react";
import { Button } from "@/components/actions/button";
interface ButtonGroupProps extends React.ComponentProps<"div"> {
    orientation?: "horizontal" | "vertical";
}
export declare function ButtonGroup({ orientation, className, children, ...props }: ButtonGroupProps): import("react/jsx-runtime").JSX.Element;
export declare function CompactButton({ className, ...props }: React.ComponentProps<typeof Button>): import("react/jsx-runtime").JSX.Element;
export declare function FancyButton({ className, ...props }: React.ComponentProps<typeof Button>): import("react/jsx-runtime").JSX.Element;
export declare function LinkButton({ className, ...props }: React.ComponentProps<typeof Button>): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=button-variants.d.ts.map