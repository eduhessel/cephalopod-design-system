"use client"

import { Button } from "@/components/actions/button";
import { Toaster } from "@/components/feedback/sonner";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function ToastPage() {
    return (
        <div className="p-10 space-y-12">
            <Toaster />
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Toast</h1>
                <p className="text-muted-foreground">
                    A toast notification system for providing feedback to users.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Variants</h2>
                <div className="flex flex-wrap gap-4">
                    <Button variant="outline" onClick={() => toast("Default toast notification")}>
                        Default
                    </Button>
                    <Button variant="outline" onClick={() => toast.success("Operation completed successfully")}>
                        Success
                    </Button>
                    <Button variant="outline" onClick={() => toast.error("An error occurred")}>
                        Error
                    </Button>
                    <Button variant="outline" onClick={() => toast.info("New information available")}>
                        Info
                    </Button>
                    <Button variant="outline" onClick={() => toast.warning("Please check your input")}>
                        Warning
                    </Button>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">With Action</h2>
                <div className="flex flex-wrap gap-4">
                    <Button
                        variant="outline"
                        onClick={() =>
                            toast("Event has been created", {
                                description: "Monday, January 3, 2024 at 9:00 AM",
                                action: {
                                    label: "Undo",
                                    onClick: () => console.log("Undo"),
                                },
                            })
                        }
                    >
                        Show with Action
                    </Button>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { toast } from "sonner"

toast("Event has been created", {
  description: "Monday, January 3, 2024 at 9:00 AM",
  action: {
    label: "Undo",
    onClick: () => console.log("Undo"),
  },
})`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}

