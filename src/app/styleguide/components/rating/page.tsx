"use client"

import { Rating } from "@/components/data-display/rating";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { useState } from "react";

export default function RatingPage() {
    const [value, setValue] = useState(3);

    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Rating</h1>
                <p className="text-muted-foreground">
                    A rating component for collecting user feedback or displaying scores.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Interactive</h2>
                <Rating value={value} onValueChange={setValue} />
                <p className="text-sm text-muted-foreground">Current value: {value}</p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Read-only</h2>
                <Rating value={4} readonly />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Custom Max</h2>
                <Rating value={7} max={10} />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { Rating } from "@/components/data-display/rating"

const [value, setValue] = useState(3)

<Rating value={value} onValueChange={setValue} />`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
