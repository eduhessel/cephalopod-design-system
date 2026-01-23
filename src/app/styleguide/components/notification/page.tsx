"use client"

import { Notification } from "@/components/feedback/notification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function NotificationPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Notification</h1>
                <p className="text-muted-foreground">
                    A notification component for system-level messages.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Variants</h2>
                <div className="flex flex-col gap-4 max-w-[500px]">
                    <Notification
                        title="Success"
                        description="Your changes have been saved successfully."
                        type="success"
                        onClose={() => { }}
                    />
                    <Notification
                        title="Error"
                        description="There was an error processing your request."
                        type="error"
                        onClose={() => { }}
                    />
                    <Notification
                        title="Information"
                        description="A new update is available for your account."
                        type="info"
                        onClose={() => { }}
                    />
                    <Notification
                        title="Default"
                        description="This is a standard notification message."
                        type="default"
                        onClose={() => { }}
                    />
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
                            <code>{`import { Notification } from "@/components/feedback/notification"

<Notification
  title="Success"
  description="Your changes have been saved successfully."
  type="success"
  onClose={() => {}}
/>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
