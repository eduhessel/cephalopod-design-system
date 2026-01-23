"use client"

import { Label } from "@/components/forms/label"
import { Input } from "@/components/forms/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function LabelPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Label</h1>
                <p className="text-muted-foreground">
                    Renders an accessible label associated with a form control.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="email-label">Email Address</Label>
                    <Input type="email" id="email-label" placeholder="Email" />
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
                            <code>{`import { Label } from "cephalopod-design-system"
import { Input } from "cephalopod-design-system"

<div className="grid w-full max-w-sm items-center gap-1.5">
  <Label htmlFor="email">Email Address</Label>
  <Input type="email" id="email" placeholder="Email" />
</div>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}

