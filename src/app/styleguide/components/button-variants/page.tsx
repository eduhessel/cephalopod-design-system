"use client"

import { Button } from "@/components/actions/button";
import { ButtonGroup, CompactButton, FancyButton, LinkButton } from "@/components/actions/button-variants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { Plus, Mail, Trash } from "lucide-react";

export default function ButtonVariantsPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Button Variants</h1>
                <p className="text-muted-foreground">
                    Specialized button variants for different use cases.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Button Group</h2>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <p className="text-sm font-medium">Horizontal</p>
                        <ButtonGroup>
                            <Button variant="outline">Left</Button>
                            <Button variant="outline">Middle</Button>
                            <Button variant="outline">Right</Button>
                        </ButtonGroup>
                    </div>
                    <div className="space-y-2">
                        <p className="text-sm font-medium">Vertical</p>
                        <ButtonGroup orientation="vertical">
                            <Button variant="outline">Top</Button>
                            <Button variant="outline">Middle</Button>
                            <Button variant="outline">Bottom</Button>
                        </ButtonGroup>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Compact Button</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <CompactButton>Compact</CompactButton>
                    <CompactButton variant="outline">Outline</CompactButton>
                    <CompactButton variant="secondary" size="icon">
                        <Plus className="size-4" />
                    </CompactButton>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Fancy Button</h2>
                <div className="flex flex-wrap gap-4">
                    <FancyButton>Fancy Button</FancyButton>
                    <FancyButton size="lg">Large Fancy</FancyButton>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Link Button</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <LinkButton>Click here</LinkButton>
                    <span className="text-sm text-muted-foreground">or</span>
                    <LinkButton className="text-destructive">Delete account</LinkButton>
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
                            <code>{`import { ButtonGroup, CompactButton, FancyButton, LinkButton } from "@/components/button-variants"

// Button Group
<ButtonGroup>
  <Button>One</Button>
  <Button>Two</Button>
</ButtonGroup>

// Compact
<CompactButton>Small</CompactButton>

// Fancy
<FancyButton>Gradient</FancyButton>

// Link
<LinkButton>Text Link</LinkButton>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
