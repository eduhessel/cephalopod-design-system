"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card"
import { Badge } from "@/components/data-display/badge"
import { CheckCircle2, Copy } from "lucide-react"
import { Button } from "@/components/actions/button"

export default function InstallationPage() {
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
    }

    return (
        <div className="p-10 space-y-12 max-w-4xl">
            <div className="space-y-2">
                <Badge variant="secondary" className="mb-2">Getting Started</Badge>
                <h1 className="text-4xl font-bold tracking-tight">Installation</h1>
                <p className="text-muted-foreground text-lg">
                    Learn how to install and configure the Cephalopod Design System in your project.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">1. Install Package</h2>
                <p className="text-muted-foreground">
                    Install the design system via npm or yarn.
                </p>
                <Card className="bg-muted/50 border-primary/10">
                    <CardContent className="p-6 font-mono text-sm relative group">
                        <div className="flex justify-between items-center">
                            <span className="text-primary">npm install cephalopod-design-system</span>
                            <Button variant="ghost" size="icon" onClick={() => copyToClipboard("npm install cephalopod-design-system")}>
                                <Copy className="size-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">2. Import Styles</h2>
                <p className="text-muted-foreground">
                    Add the global CSS to your main entry file (e.g., <code className="bg-muted px-1 rounded">main.tsx</code> or <code className="bg-muted px-1 rounded">_app.tsx</code>).
                </p>
                <Card className="bg-muted/50 border-primary/10">
                    <CardContent className="p-6 font-mono text-sm relative group">
                        <div className="flex justify-between items-center">
                            <span className="text-primary">import "cephalopod-design-system/dist/index.css"</span>
                            <Button variant="ghost" size="icon" onClick={() => copyToClipboard('import "cephalopod-design-system/dist/index.css"')}>
                                <Copy className="size-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">3. Usage</h2>
                <p className="text-muted-foreground">
                    Import components directly from the package.
                </p>
                <Card className="bg-muted/50 border-primary/10">
                    <CardContent className="p-6 font-mono text-sm">
                        <pre className="text-primary">
                            {`import { Button } from "cephalopod-design-system"

export default function App() {
  return (
    <Button variant="default">
      Click me
    </Button>
  )
}`}
                        </pre>
                    </CardContent>
                </Card>
            </section>

            <div className="pt-8 border-t">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <CheckCircle2 className="size-5 text-primary" />
                    <span>Built with Tailwind CSS v4</span>
                    <CheckCircle2 className="size-5 text-primary" />
                    <span>Fully Accessible</span>
                    <CheckCircle2 className="size-5 text-primary" />
                    <span>Type Safe</span>
                </div>
            </div>
        </div>
    )
}
