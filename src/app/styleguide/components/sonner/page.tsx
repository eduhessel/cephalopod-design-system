"use client"

import { toast } from "sonner"
import { Button } from "@/components/actions/button"
import { Toaster } from "@/components/feedback/sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function SonnerPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Sonner</h1>
                <p className="text-muted-foreground">
                    An opinionated toast component for React.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <Button
                    variant="outline"
                    onClick={() =>
                        toast("Event has been created", {
                            description: "Sunday, December 03, 2023 at 9:00 AM",
                            action: {
                                label: "Undo",
                                onClick: () => console.log("Undo"),
                            },
                        })
                    }
                >
                    Show Toast
                </Button>
                <Toaster />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Code</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { toast } from "sonner"
import { Button } from "@/components/actions/button"
import { Toaster } from "@/components/feedback/sonner"

<Button
  variant="outline"
  onClick={() =>
    toast("Event has been created", {
      description: "Sunday, December 03, 2023 at 9:00 AM",
      action: {
        label: "Undo",
        onClick: () => console.log("Undo"),
      },
    })
  }
>
  Show Toast
</Button>
<Toaster />`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}
