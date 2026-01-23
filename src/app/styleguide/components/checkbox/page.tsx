"use client"

import { Checkbox } from "@/components/forms/checkbox"
import { Label } from "@/components/forms/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function CheckboxPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Checkbox</h1>
                <p className="text-muted-foreground">
                    A control that allows the user to toggle between checked and unchecked states.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <div className="flex items-center space-x-2">
                    <Checkbox id="terms" />
                    <Label htmlFor="terms">Accept terms and conditions</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox id="disabled" disabled />
                    <Label htmlFor="disabled">Disabled checkbox</Label>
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
                            <code>{`import { Checkbox } from "@/components/forms/checkbox"
import { Label } from "@/components/forms/label"

<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms and conditions</Label>
</div>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}
