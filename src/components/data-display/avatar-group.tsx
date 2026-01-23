import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/data-display/avatar"

interface AvatarGroupProps extends React.ComponentProps<"div"> {
    max?: number
    total?: number
    size?: "sm" | "md" | "lg"
}

export function AvatarGroup({
    children,
    max = 4,
    total,
    size = "md",
    className,
    ...props
}: AvatarGroupProps) {
    const avatars = React.Children.toArray(children)
    const displayAvatars = avatars.slice(0, max)
    const remainingCount = total ? total - max : avatars.length - max

    const sizeClasses = {
        sm: "size-6 text-[10px]",
        md: "size-8 text-xs",
        lg: "size-10 text-sm",
    }

    return (
        <div
            className={cn("flex -space-x-2", className)}
            {...props}
        >
            {displayAvatars.map((avatar, index) => {
                const element = avatar as React.ReactElement<{ className?: string }>
                return (
                    <div key={index} className="ring-2 ring-background rounded-full">
                        {React.cloneElement(element, {
                            className: cn(sizeClasses[size], element.props.className),
                        })}
                    </div>
                )
            })}
            {remainingCount > 0 && (
                <div className={cn(
                    "flex items-center justify-center rounded-full bg-muted text-muted-foreground ring-2 ring-background font-medium",
                    sizeClasses[size]
                )}>
                    +{remainingCount}
                </div>
            )}
        </div>
    )
}

export function AvatarGroupCompact({
    children,
    max = 3,
    total,
    size = "sm",
    className,
    ...props
}: AvatarGroupProps) {
    return (
        <AvatarGroup
            max={max}
            total={total}
            size={size}
            className={cn("-space-x-3", className)}
            {...props}
        >
            {children}
        </AvatarGroup>
    )
}
