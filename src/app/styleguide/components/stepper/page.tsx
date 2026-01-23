"use client"

import { Stepper } from "@/components/data-display/stepper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { Button } from "@/components/actions/button";
import { useState } from "react";

export default function StepperPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const steps = [
        { title: "Personal Info", description: "Name and email" },
        { title: "Account", description: "Username and password" },
        { title: "Review", description: "Verify your details" },
    ];

    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Stepper</h1>
                <p className="text-muted-foreground">
                    A component for displaying progress through a multi-step process.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Horizontal</h2>
                <div className="w-full max-w-[800px] space-y-8">
                    <Stepper steps={steps} currentStep={currentStep} variant="horizontal" />
                    <div className="flex gap-2 justify-center">
                        <Button
                            variant="outline"
                            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                            disabled={currentStep === 0}
                        >
                            Previous
                        </Button>
                        <Button
                            onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                            disabled={currentStep === steps.length - 1}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Vertical</h2>
                <Stepper steps={steps} currentStep={currentStep} variant="vertical" />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Dots</h2>
                <Stepper steps={steps} currentStep={currentStep} variant="dot" />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { Stepper } from "@/components/data-display/stepper"

const steps = [
  { title: "Step 1", description: "Desc 1" },
  { title: "Step 2", description: "Desc 2" },
]

<Stepper steps={steps} currentStep={1} variant="horizontal" />`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
