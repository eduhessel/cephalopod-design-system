"use client"

import { Textarea } from "@/components/forms/textarea"
import { Label } from "@/components/forms/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function TextareaPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Textarea</h1>
                <p className="text-muted-foreground">
                    Displays a form textarea or a component that looks like a textarea.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <div className="grid w-full gap-1.5">
                    <Label htmlFor="message">Your message</Label>
                    <Textarea placeholder="Type your message here." id="message" />
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Code</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { Textarea } from "@/components/forms/textarea"
import { Label } from "@/components/forms/label"

<div className="grid w-full gap-1.5">
  <Label htmlFor="message">Your message</Label>
  <Textarea placeholder="Type your message here." id="message" />
</div>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}
