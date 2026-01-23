import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
type SegmentedControlProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & {
    options: {
        label: string;
        value: string;
    }[];
};
export declare function SegmentedControl({ options, className, type, ...props }: SegmentedControlProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=segmented-control.d.ts.map