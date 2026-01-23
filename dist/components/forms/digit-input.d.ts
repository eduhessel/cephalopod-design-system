import * as React from "react";
interface DigitInputProps extends Omit<React.ComponentProps<"div">, "onChange"> {
    length?: number;
    value?: string;
    onChange?: (value: string) => void;
}
export declare function DigitInput({ length, value, onChange, className, ...props }: DigitInputProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=digit-input.d.ts.map