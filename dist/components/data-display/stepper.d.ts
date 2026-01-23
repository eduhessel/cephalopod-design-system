import * as React from "react";
interface StepperProps extends React.ComponentProps<"div"> {
    steps: {
        title: string;
        description?: string;
    }[];
    currentStep: number;
    variant?: "horizontal" | "vertical" | "dot";
}
export declare function Stepper({ steps, currentStep, variant, className, ...props }: StepperProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=stepper.d.ts.map