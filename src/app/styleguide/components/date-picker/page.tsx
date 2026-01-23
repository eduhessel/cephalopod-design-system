"use client"

import { DatePicker } from "@/components/forms/date-picker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function DatePickerPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Date Picker</h1>
                <p className="text-muted-foreground">
                    A component for selecting a date from a calendar.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <DatePicker />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { DatePicker } from "@/components/forms/date-picker"

<DatePicker />`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
