import * as React from "react";
interface FileUploadProps extends React.ComponentProps<"div"> {
    onFilesChange?: (files: File[]) => void;
    accept?: string;
    multiple?: boolean;
}
export declare function FileUpload({ onFilesChange, accept, multiple, className, ...props }: FileUploadProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=file-upload.d.ts.map