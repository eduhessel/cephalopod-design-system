"use client"

import { Banner } from "@/components/data-display/banner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function BannerPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Banner</h1>
                <p className="text-muted-foreground">
                    A top-level notification banner for important system messages.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Variants</h2>
                <div className="flex flex-col gap-4">
                    <Banner variant="success" title="Success">
                        Your subscription has been renewed successfully.
                    </Banner>
                    <Banner variant="warning" title="Warning">
                        Your account will expire in 3 days. Please renew soon.
                    </Banner>
                    <Banner variant="error" title="Error">
                        There was a problem processing your last payment.
                    </Banner>
                    <Banner variant="info" title="Information">
                        A new version of the design system is now available.
                    </Banner>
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
                            <code>{`import { Banner } from "@/components/data-display/banner"

<Banner variant="success" title="Success" onClose={() => {}}>
  Your subscription has been renewed successfully.
</Banner>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
