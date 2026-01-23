"use client"

import { ColorPicker } from "@/components/forms/color-picker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { useState } from "react";

export default function ColorPickerPage() {
    const [color, setColor] = useState("#3b82f6");

    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Color Picker</h1>
                <p className="text-muted-foreground">
                    A component for selecting a color.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <div className="space-y-4">
                    <ColorPicker
                        label="Select a color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    />
                    <p className="text-sm text-muted-foreground">Selected: <span className="font-mono">{color}</span></p>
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
                            <code>{`import { ColorPicker } from "@/components/forms/color-picker"

const [color, setColor] = useState("#3b82f6")

<ColorPicker 
  label="Select a color" 
  value={color} 
  onChange={(e) => setColor(e.target.value)} 
/>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
