import * as React from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/feedback/alert"
import { cn } from "@/lib/utils"
import { Bell, CheckCircle2, AlertCircle, Info, X } from "lucide-react"

interface NotificationProps extends React.ComponentProps<typeof Alert> {
    title?: string
    description?: string
    type?: "default" | "success" | "error" | "info"
    onClose?: () => void
}

const icons = {
    default: Bell,
    success: CheckCircle2,
    error: AlertCircle,
    info: Info,
}

export function Notification({
    title,
    description,
    type = "default",
    onClose,
    className,
    children,
    ...props
}: NotificationProps) {
    const Icon = icons[type]

    return (
        <Alert
            className={cn(
                "relative pr-10",
                type === "success" && "border-success/50 text-success [&>svg]:text-success",
                type === "error" && "border-destructive/50 text-destructive [&>svg]:text-destructive",
                type === "info" && "border-info/50 text-info [&>svg]:text-info",
                className
            )}
            {...props}
        >
            <Icon className="h-4 w-4" />
            {title && <AlertTitle>{title}</AlertTitle>}
            {description && <AlertDescription>{description}</AlertDescription>}
            {children}
            {onClose && (
                <button
                    onClick={onClose}
                    className="absolute right-2 top-2 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
                >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Close</span>
                </button>
            )}
        </Alert>
    )
}
