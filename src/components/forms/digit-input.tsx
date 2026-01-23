"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/forms/input"

interface DigitInputProps extends Omit<React.ComponentProps<"div">, "onChange"> {
    length?: number
    value?: string
    onChange?: (value: string) => void
}

export function DigitInput({
    length = 6,
    value = "",
    onChange,
    className,
    ...props
}: DigitInputProps) {
    const inputs = React.useRef<(HTMLInputElement | null)[]>([])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const val = e.target.value
        if (!/^\d*$/.test(val)) return

        const newValue = value.split("")
        newValue[index] = val.slice(-1)
        const finalValue = newValue.join("")
        onChange?.(finalValue)

        if (val && index < length - 1) {
            inputs.current[index + 1]?.focus()
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !value[index] && index > 0) {
            inputs.current[index - 1]?.focus()
        }
    }

    return (
        <div className={cn("flex gap-2", className)} {...props}>
            {Array.from({ length }).map((_, i) => (
                <Input
                    key={i}
                    ref={(el) => { inputs.current[i] = el }}
                    className="size-10 text-center text-lg font-bold p-0"
                    value={value[i] ?? ""}
                    onChange={(e) => handleChange(e, i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    inputMode="numeric"
                    maxLength={1}
                />
            ))}
        </div>
    )
}
