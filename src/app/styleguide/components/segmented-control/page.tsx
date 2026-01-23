"use client"

import { SegmentedControl } from "@/components/forms/segmented-control";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { useState } from "react";

export default function SegmentedControlPage() {
    const [value, setValue] = useState("daily");
    const options = [
        { label: "Daily", value: "daily" },
        { label: "Weekly", value: "weekly" },
        { label: "Monthly", value: "monthly" },
    ];

    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Segmented Control</h1>
                <p className="text-muted-foreground">
                    A linear set of two or more segments, each of which functions as a mutually exclusive button.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <SegmentedControl
                    type="single"
                    options={options}
                    value={value}
                    onValueChange={(val: string) => val && setValue(val)}
                />
                <p className="text-sm text-muted-foreground">Selected: {value}</p>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Full Width</h2>
                <div className="w-full max-w-[500px]">
                    <SegmentedControl
                        type="single"
                        options={options}
                        value={value}
                        onValueChange={(val: string) => val && setValue(val)}
                        className="w-full"
                    />
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { SegmentedControl } from "@/components/forms/segmented-control"

const options = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
]

<SegmentedControl
  type="single"
  options={options}
  value={value}
  onValueChange={setValue}
/>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
