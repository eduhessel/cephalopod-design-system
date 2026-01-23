"use client"

import { Input } from "@/components/forms/input"
import { Label } from "@/components/forms/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function InputPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Input</h1>
                <p className="text-muted-foreground">
                    Displays a form input field or a component that looks like an input field.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Examples</h2>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input type="email" id="email" placeholder="Email" />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="password">Password</Label>
                    <Input type="password" id="password" placeholder="Password" />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="disabled">Disabled</Label>
                    <Input disabled type="email" id="disabled" placeholder="Email" />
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
                            <code>{`import { Input } from "cephalopod-design-system"
import { Label } from "cephalopod-design-system"

<div className="grid w-full max-w-sm items-center gap-1.5">
  <Label htmlFor="email">Email</Label>
  <Input type="email" id="email" placeholder="Email" />
</div>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}

