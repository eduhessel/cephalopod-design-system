"use client"

import { Button } from "@/components/actions/button";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/overlay/tooltip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";
import { Info } from "lucide-react";

export default function TooltipPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Tooltip</h1>
                <p className="text-muted-foreground">
                    A popup that displays information related to an element.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Variants</h2>
                <TooltipProvider>
                    <div className="flex flex-wrap gap-4">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="outline">Top</Button>
                            </TooltipTrigger>
                            <TooltipContent side="top">
                                <p>Tooltip on top</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="outline">Bottom</Button>
                            </TooltipTrigger>
                            <TooltipContent side="bottom">
                                <p>Tooltip on bottom</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="outline">Left</Button>
                            </TooltipTrigger>
                            <TooltipContent side="left">
                                <p>Tooltip on left</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="outline">Right</Button>
                            </TooltipTrigger>
                            <TooltipContent side="right">
                                <p>Tooltip on right</p>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                </TooltipProvider>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">With Icon</h2>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Info className="h-4 w-4" />
                                <span className="sr-only">Info</span>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>More information about this feature</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/overlay/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>Hover me</TooltipTrigger>
    <TooltipContent>
      <p>Add to library</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
