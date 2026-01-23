"use client"

import { Badge } from "@/components/data-display/badge";
import { StatusBadge, Tag } from "@/components/data-display/badge-variants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function BadgePage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Badge</h1>
                <p className="text-muted-foreground">
                    Small status descriptors for UI elements.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Base Variants</h2>
                <div className="flex flex-wrap gap-4">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Status Badges</h2>
                <div className="flex flex-wrap gap-4">
                    <StatusBadge status="success">Active</StatusBadge>
                    <StatusBadge status="warning">Pending</StatusBadge>
                    <StatusBadge status="error">Failed</StatusBadge>
                    <StatusBadge status="info">Processing</StatusBadge>
                    <StatusBadge status="default">Offline</StatusBadge>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Tags</h2>
                <div className="flex flex-wrap gap-4">
                    <Tag>React</Tag>
                    <Tag>TypeScript</Tag>
                    <Tag>Tailwind</Tag>
                    <Tag>Next.js</Tag>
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
                            <code>{`import { Badge } from "@/components/data-display/badge"
import { StatusBadge, Tag } from "@/components/badge-variants"

// Base Badge
<Badge variant="outline">Outline</Badge>

// Status Badge
<StatusBadge status="success">Active</StatusBadge>

// Tag
<Tag>Next.js</Tag>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
