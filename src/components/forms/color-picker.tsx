"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/forms/input"

interface ColorPickerProps extends Omit<React.ComponentProps<"input">, "type"> {
    label?: string
}

export function ColorPicker({
    label,
    className,
    ...props
}: ColorPickerProps) {
    return (
        <div className={cn("flex items-center gap-3", className)}>
            <div className="relative size-10 shrink-0 overflow-hidden rounded-md border">
                <input
                    type="color"
                    className="absolute inset-0 size-[150%] -translate-x-[15%] -translate-y-[15%] cursor-pointer"
                    {...props}
                />
            </div>
            {label && <span className="text-sm font-medium">{label}</span>}
        </div>
    )
}
