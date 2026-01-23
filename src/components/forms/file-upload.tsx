"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Upload, X, FileText } from "lucide-react"
import { Button } from "@/components/actions/button"

interface FileUploadProps extends React.ComponentProps<"div"> {
    onFilesChange?: (files: File[]) => void
    accept?: string
    multiple?: boolean
}

export function FileUpload({
    onFilesChange,
    accept,
    multiple = false,
    className,
    ...props
}: FileUploadProps) {
    const [files, setFiles] = React.useState<File[]>([])
    const inputRef = React.useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files)
            const updatedFiles = multiple ? [...files, ...newFiles] : newFiles
            setFiles(updatedFiles)
            onFilesChange?.(updatedFiles)
        }
    }

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index)
        setFiles(updatedFiles)
        onFilesChange?.(updatedFiles)
    }

    return (
        <div className={cn("space-y-4", className)} {...props}>
            <div
                onClick={() => inputRef.current?.click()}
                className={cn(
                    "flex flex-col items-center justify-center border-2 border-dashed border-muted rounded-lg p-8 cursor-pointer hover:border-primary transition-colors",
                    "bg-muted/50"
                )}
            >
                <Upload className="size-8 text-muted-foreground mb-2" />
                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">
                    {accept ? `Accepted: ${accept}` : "Any file type"}
                </p>
                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    multiple={multiple}
                    accept={accept}
                    onChange={handleFileChange}
                />
            </div>

            {files.length > 0 && (
                <div className="space-y-2">
                    {files.map((file, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between p-2 rounded-md border bg-card"
                        >
                            <div className="flex items-center gap-2 overflow-hidden">
                                <FileText className="size-4 shrink-0 text-muted-foreground" />
                                <span className="text-sm truncate">{file.name}</span>
                                <span className="text-xs text-muted-foreground">
                                    ({(file.size / 1024).toFixed(1)} KB)
                                </span>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="size-7"
                                onClick={() => removeFile(i)}
                            >
                                <X className="size-4" />
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
