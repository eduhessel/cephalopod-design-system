"use client"

import { Slider } from "@/components/forms/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"

export default function SliderPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Slider</h1>
                <p className="text-muted-foreground">
                    An input where the user selects a value from a given range.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <Slider defaultValue={[50]} max={100} step={1} className="w-[60%]" />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Code</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { Slider } from "@/components/forms/slider"

<Slider defaultValue={[50]} max={100} step={1} />`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}
