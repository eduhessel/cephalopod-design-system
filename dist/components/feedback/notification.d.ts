import * as React from "react";
import { Alert } from "@/components/feedback/alert";
interface NotificationProps extends React.ComponentProps<typeof Alert> {
    title?: string;
    description?: string;
    type?: "default" | "success" | "error" | "info";
    onClose?: () => void;
}
export declare function Notification({ title, description, type, onClose, className, children, ...props }: NotificationProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=notification.d.ts.map