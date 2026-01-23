import * as React from "react"
import { cn } from "@/lib/utils"
import { Star } from "lucide-react"

interface RatingProps extends React.ComponentProps<"div"> {
    value?: number
    max?: number
    onValueChange?: (value: number) => void
    readonly?: boolean
}

export function Rating({
    value = 0,
    max = 5,
    onValueChange,
    readonly = false,
    className,
    ...props
}: RatingProps) {
    const [hoverValue, setHoverValue] = React.useState<number | null>(null)

    const displayValue = hoverValue ?? value

    return (
        <div
            className={cn("flex items-center gap-1", className)}
            {...props}
        >
            {Array.from({ length: max }).map((_, i) => {
                const starValue = i + 1
                return (
                    <button
                        key={i}
                        type="button"
                        disabled={readonly}
                        className={cn(
                            "transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm",
                            readonly ? "cursor-default" : "cursor-pointer"
                        )}
                        onMouseEnter={() => !readonly && setHoverValue(starValue)}
                        onMouseLeave={() => !readonly && setHoverValue(null)}
                        onClick={() => !readonly && onValueChange?.(starValue)}
                    >
                        <Star
                            className={cn(
                                "size-5",
                                starValue <= displayValue
                                    ? "fill-primary text-primary"
                                    : "fill-transparent text-muted-foreground"
                            )}
                        />
                    </button>
                )
            })}
        </div>
    )
}
