"use client"

import { Separator } from "@/components/data-display/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function DividerPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Divider</h1>
                <p className="text-muted-foreground">
                    Visually or semantically separates content.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Horizontal</h2>
                <div className="w-full max-w-[300px] space-y-1">
                    <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
                    <p className="text-sm text-muted-foreground">
                        An open-source UI component library.
                    </p>
                    <Separator className="my-4" />
                    <div className="flex h-5 items-center space-x-4 text-sm">
                        <div>Blog</div>
                        <Separator orientation="vertical" />
                        <div>Docs</div>
                        <Separator orientation="vertical" />
                        <div>Source</div>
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
                            <code>{`import { Separator } from "@/components/data-display/separator"

// Horizontal
<Separator />

// Vertical
<div className="flex h-5 items-center space-x-4">
  <div>Item 1</div>
  <Separator orientation="vertical" />
  <div>Item 2</div>
</div>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
