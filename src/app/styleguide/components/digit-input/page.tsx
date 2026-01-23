"use client"

import { DigitInput } from "@/components/forms/digit-input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { useState } from "react";

export default function DigitInputPage() {
    const [value, setValue] = useState("");

    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Digit Input</h1>
                <p className="text-muted-foreground">
                    A component for entering multi-digit codes like OTP.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example (6 digits)</h2>
                <div className="space-y-4">
                    <DigitInput value={value} onChange={setValue} length={6} />
                    <p className="text-sm text-muted-foreground">Value: <span className="font-mono">{value}</span></p>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Short (4 digits)</h2>
                <DigitInput length={4} />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { DigitInput } from "@/components/forms/digit-input"

const [value, setValue] = useState("")

<DigitInput 
  value={value} 
  onChange={setValue} 
  length={6} 
/>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
