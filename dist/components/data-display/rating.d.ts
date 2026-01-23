import * as React from "react";
interface RatingProps extends React.ComponentProps<"div"> {
    value?: number;
    max?: number;
    onValueChange?: (value: number) => void;
    readonly?: boolean;
}
export declare function Rating({ value, max, onValueChange, readonly, className, ...props }: RatingProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=rating.d.ts.map