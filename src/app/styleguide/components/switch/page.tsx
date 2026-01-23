"use client"

import { Switch } from "@/components/forms/switch"
import { Label } from "@/components/forms/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function SwitchPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Switch</h1>
                <p className="text-muted-foreground">
                    A control that allows the user to toggle between checked and unchecked states.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <div className="flex items-center space-x-2">
                    <Switch id="airplane-mode" />
                    <Label htmlFor="airplane-mode">Airplane Mode</Label>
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
                            <code>{`import { Switch } from "cephalopod-design-system"
import { Label } from "cephalopod-design-system"

<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">Airplane Mode</Label>
</div>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}

