"use client"

import { Button } from "@/components/actions/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"
import { Mail, Loader2, ArrowRight } from "lucide-react"

export default function ButtonPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Button</h1>
                <p className="text-muted-foreground">
                    Displays a button or a component that looks like a button.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Variants</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button variant="default">Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                    <Button variant="destructive">Destructive</Button>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Sizes</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon"><Mail className="size-4" /></Button>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">States</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button disabled>Disabled</Button>
                    <Button>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Please wait
                    </Button>
                    <Button>
                        Next Step
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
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
                            <code>{`import { Button } from "@/components/actions/button"

<Button variant="outline" size="lg">
  Click me
</Button>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    )
}
