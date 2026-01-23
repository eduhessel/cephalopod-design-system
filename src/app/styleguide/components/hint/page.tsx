"use client"

import { Hint } from "@/components/typography/hint";
import { Input } from "@/components/forms/input";
import { Label } from "@/components/forms/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function HintPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Hint</h1>
                <p className="text-muted-foreground">
                    A component for displaying helper text or validation messages.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Examples</h2>
                <div className="max-w-sm space-y-6">
                    <div className="space-y-1">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" placeholder="m@example.com" />
                        <Hint>We&apos;ll never share your email with anyone else.</Hint>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" />
                        <Hint variant="error">Password must be at least 8 characters.</Hint>
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="username">Username</Label>
                        <Input id="username" defaultValue="johndoe" />
                        <Hint variant="success">Username is available.</Hint>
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
                            <code>{`import { Hint } from "@/components/typography/hint"

<div className="space-y-1">
  <Label>Email</Label>
  <Input />
  <Hint>Helper text goes here.</Hint>
</div>

<Hint variant="error">Error message.</Hint>
<Hint variant="success">Success message.</Hint>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
