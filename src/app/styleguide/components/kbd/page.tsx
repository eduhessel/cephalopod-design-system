"use client"

import { Kbd } from "@/components/data-display/kbd";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function KbdPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Kbd</h1>
                <p className="text-muted-foreground">
                    A component for displaying keyboard shortcuts.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Examples</h2>
                <div className="flex flex-col gap-4">
                    <div className="flex gap-2 items-center">
                        <span className="text-sm">Search:</span>
                        <Kbd>⌘</Kbd>
                        <Kbd>K</Kbd>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="text-sm">Copy:</span>
                        <Kbd>Ctrl</Kbd>
                        <Kbd>C</Kbd>
                    </div>
                    <div className="flex gap-2 items-center">
                        <span className="text-sm">Format:</span>
                        <Kbd>Shift</Kbd>
                        <Kbd>Alt</Kbd>
                        <Kbd>F</Kbd>
                    </div>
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
                            <code>{`import { Kbd } from "@/components/data-display/kbd"

<div className="flex gap-1 items-center">
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</div>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
