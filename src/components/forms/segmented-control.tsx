"use client"

import * as React from "react"
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group"
import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/actions/toggle"

type SegmentedControlProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & {
    options: { label: string; value: string }[]
}

export function SegmentedControl({
    options,
    className,
    type = "single",
    ...props
}: SegmentedControlProps) {
    return (
        <ToggleGroupPrimitive.Root
            type={type as any}
            className={cn(
                "inline-flex bg-muted p-1 rounded-lg gap-0",
                className
            )}
            {...props}
        >
            {options.map((option) => (
                <ToggleGroupPrimitive.Item
                    key={option.value}
                    value={option.value}
                    className={cn(
                        toggleVariants({ variant: "default", size: "default" }),
                        "rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                        "data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-sm",
                        "hover:bg-transparent hover:text-muted-foreground",
                        "flex-1"
                    )}
                >
                    {option.label}
                </ToggleGroupPrimitive.Item>
            ))}
        </ToggleGroupPrimitive.Root>
    )
}
