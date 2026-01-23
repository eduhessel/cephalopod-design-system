import * as React from "react"
import { cn } from "@/lib/utils"
import { X, Info, AlertTriangle, CheckCircle2, AlertCircle } from "lucide-react"

interface BannerProps extends React.ComponentProps<"div"> {
    variant?: "default" | "success" | "warning" | "error" | "info"
    onClose?: () => void
    title?: string
}

const icons = {
    default: Info,
    success: CheckCircle2,
    warning: AlertTriangle,
    error: AlertCircle,
    info: Info,
}

export function Banner({
    variant = "default",
    title,
    onClose,
    className,
    children,
    ...props
}: BannerProps) {
    const Icon = icons[variant]

    return (
        <div
            className={cn(
                "relative w-full px-4 py-3 flex items-start gap-3 text-sm font-medium transition-colors",
                variant === "default" && "bg-muted text-muted-foreground",
                variant === "success" && "bg-success text-success-foreground",
                variant === "warning" && "bg-warning text-warning-foreground",
                variant === "error" && "bg-destructive text-destructive-foreground",
                variant === "info" && "bg-info text-info-foreground",
                className
            )}
            {...props}
        >
            <Icon className="h-5 w-5 shrink-0" />
            <div className="flex-1">
                {title && <div className="font-bold">{title}</div>}
                <div>{children}</div>
            </div>
            {onClose && (
                <button
                    onClick={onClose}
                    className="shrink-0 rounded-md p-1 hover:bg-black/10 transition-colors"
                >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Close</span>
                </button>
            )}
        </div>
    )
}
