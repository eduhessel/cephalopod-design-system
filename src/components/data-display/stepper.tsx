import * as React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface StepperProps extends React.ComponentProps<"div"> {
    steps: { title: string; description?: string }[]
    currentStep: number
    variant?: "horizontal" | "vertical" | "dot"
}

export function Stepper({
    steps,
    currentStep,
    variant = "horizontal",
    className,
    ...props
}: StepperProps) {
    if (variant === "dot") {
        return (
            <div className={cn("flex gap-2", className)} {...props}>
                {steps.map((_, i) => (
                    <div
                        key={i}
                        className={cn(
                            "size-2.5 rounded-full transition-colors",
                            i <= currentStep ? "bg-primary" : "bg-muted"
                        )}
                    />
                ))}
            </div>
        )
    }

    return (
        <div
            className={cn(
                "flex gap-4",
                variant === "vertical" ? "flex-col" : "flex-row items-start",
                className
            )}
            {...props}
        >
            {steps.map((step, i) => {
                const isCompleted = i < currentStep
                const isActive = i === currentStep

                return (
                    <div
                        key={i}
                        className={cn(
                            "flex gap-3",
                            variant === "horizontal" ? "flex-1 items-center" : "items-start"
                        )}
                    >
                        <div className="relative flex flex-col items-center">
                            <div
                                className={cn(
                                    "flex size-8 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors",
                                    isCompleted && "bg-primary border-primary text-primary-foreground",
                                    isActive && "border-primary text-primary",
                                    !isCompleted && !isActive && "border-muted text-muted-foreground"
                                )}
                            >
                                {isCompleted ? <Check className="size-4" /> : i + 1}
                            </div>
                            {variant === "vertical" && i < steps.length - 1 && (
                                <div className="h-full w-0.5 bg-muted mt-2 min-h-[20px]" />
                            )}
                        </div>
                        <div className="flex flex-col">
                            <span
                                className={cn(
                                    "text-sm font-medium",
                                    isActive ? "text-foreground" : "text-muted-foreground"
                                )}
                            >
                                {step.title}
                            </span>
                            {step.description && (
                                <span className="text-xs text-muted-foreground">
                                    {step.description}
                                </span>
                            )}
                        </div>
                        {variant === "horizontal" && i < steps.length - 1 && (
                            <div className="h-px bg-muted flex-1 mx-2" />
                        )}
                    </div>
                )
            })}
        </div>
    )
}
