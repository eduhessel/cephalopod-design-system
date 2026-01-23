"use client"

import { Progress } from "@/components/data-display/progress";
import { ProgressCircle } from "@/components/data-display/progress-circle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { useState, useEffect } from "react";

export default function ProgressPage() {
    const [progress, setProgress] = useState(13);

    useEffect(() => {
        const timer = setTimeout(() => setProgress(66), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Progress</h1>
                <p className="text-muted-foreground">
                    Displays an indicator showing the completion progress of a task.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Progress Bar</h2>
                <Progress value={progress} className="w-full max-w-[400px]" />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Progress Circle</h2>
                <div className="flex gap-8 items-center">
                    <ProgressCircle value={progress} size={40} />
                    <ProgressCircle value={progress} size={60} strokeWidth={6} />
                    <ProgressCircle value={progress} size={80} strokeWidth={8} />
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
                            <code>{`import { Progress } from "@/components/data-display/progress"
import { ProgressCircle } from "@/components/data-display/progress-circle"

// Progress Bar
<Progress value={66} />

// Progress Circle
<ProgressCircle value={66} size={60} strokeWidth={6} />`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
