"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/actions/toggle-group"
import { Bold, Italic, Underline } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function ToggleGroupPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Toggle Group</h1>
                <p className="text-muted-foreground">
                    A set of two-state buttons that can be toggled on or off.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Examples</h2>
                <div className="flex flex-col gap-8">
                    <div className="space-y-2">
                        <p className="text-sm font-medium">Multiple Selection</p>
                        <ToggleGroup type="multiple">
                            <ToggleGroupItem value="bold" aria-label="Toggle bold">
                                <Bold className="h-4 w-4" />
                            </ToggleGroupItem>
                            <ToggleGroupItem value="italic" aria-label="Toggle italic">
                                <Italic className="h-4 w-4" />
                            </ToggleGroupItem>
                            <ToggleGroupItem value="underline" aria-label="Toggle underline">
                                <Underline className="h-4 w-4" />
                            </ToggleGroupItem>
                        </ToggleGroup>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm font-medium">Single Selection (Outline)</p>
                        <ToggleGroup type="single" variant="outline">
                            <ToggleGroupItem value="bold" aria-label="Toggle bold">
                                <Bold className="h-4 w-4" />
                            </ToggleGroupItem>
                            <ToggleGroupItem value="italic" aria-label="Toggle italic">
                                <Italic className="h-4 w-4" />
                            </ToggleGroupItem>
                            <ToggleGroupItem value="underline" aria-label="Toggle underline">
                                <Underline className="h-4 w-4" />
                            </ToggleGroupItem>
                        </ToggleGroup>
                    </div>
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
                            <code>{`import { ToggleGroup, ToggleGroupItem } from "@/components/actions/toggle-group"
import { Bold, Italic, Underline } from "lucide-react"

<ToggleGroup type="multiple">
  <ToggleGroupItem value="bold">
    <Bold className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="italic">
    <Italic className="h-4 w-4" />
  </ToggleGroupItem>
</ToggleGroup>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}
