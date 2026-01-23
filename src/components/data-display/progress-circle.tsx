import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressCircleProps extends React.ComponentProps<"div"> {
    value?: number
    size?: number
    strokeWidth?: number
}

export function ProgressCircle({
    value = 0,
    size = 40,
    strokeWidth = 4,
    className,
    ...props
}: ProgressCircleProps) {
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const offset = circumference - (value / 100) * circumference

    return (
        <div
            className={cn("relative flex items-center justify-center", className)}
            style={{ width: size, height: size }}
            {...props}
        >
            <svg
                className="-rotate-90"
                width={size}
                height={size}
            >
                <circle
                    className="text-muted stroke-current"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                <circle
                    className="text-primary stroke-current transition-all duration-300 ease-in-out"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
            </svg>
            <span className="absolute text-[10px] font-medium">
                {Math.round(value)}%
            </span>
        </div>
    )
}
