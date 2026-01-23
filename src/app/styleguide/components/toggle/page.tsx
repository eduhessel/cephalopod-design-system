"use client"

import { Toggle } from "@/components/actions/toggle"
import { Bold, Italic, Underline } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function TogglePage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Toggle</h1>
                <p className="text-muted-foreground">
                    A two-state button that can be either on or off.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Variants</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <Toggle aria-label="Toggle bold">
                        <Bold className="h-4 w-4" />
                    </Toggle>
                    <Toggle variant="outline" aria-label="Toggle italic">
                        <Italic className="h-4 w-4" />
                    </Toggle>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Sizes</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <Toggle size="sm" aria-label="Toggle bold">
                        <Bold className="h-4 w-4" />
                    </Toggle>
                    <Toggle size="default" aria-label="Toggle italic">
                        <Italic className="h-4 w-4" />
                    </Toggle>
                    <Toggle size="lg" aria-label="Toggle underline">
                        <Underline className="h-4 w-4" />
                    </Toggle>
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
                            <code>{`import { Toggle } from "@/components/actions/toggle"
import { Bold } from "lucide-react"

<Toggle aria-label="Toggle bold">
  <Bold className="h-4 w-4" />
</Toggle>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}
