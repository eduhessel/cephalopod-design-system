"use client"

import { Button } from "@/components/actions/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/overlay/popover";
import { Input } from "@/components/forms/input";
import { Label } from "@/components/forms/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function PopoverPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Popover</h1>
                <p className="text-muted-foreground">
                    Displays rich content in a portal, triggered by a button.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline">Open popover</Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <h4 className="font-medium leading-none">Dimensions</h4>
                                <p className="text-sm text-muted-foreground">
                                    Set the dimensions for the layer.
                                </p>
                            </div>
                            <div className="grid gap-2">
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label htmlFor="width">Width</Label>
                                    <Input
                                        id="width"
                                        defaultValue="100%"
                                        className="col-span-2 h-8"
                                    />
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label htmlFor="maxWidth">Max. width</Label>
                                    <Input
                                        id="maxWidth"
                                        defaultValue="300px"
                                        className="col-span-2 h-8"
                                    />
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label htmlFor="height">Height</Label>
                                    <Input
                                        id="height"
                                        defaultValue="25px"
                                        className="col-span-2 h-8"
                                    />
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label htmlFor="maxHeight">Max. height</Label>
                                    <Input
                                        id="maxHeight"
                                        defaultValue="none"
                                        className="col-span-2 h-8"
                                    />
                                </div>
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/overlay/popover"

<Popover>
  <PopoverTrigger>Open popover</PopoverTrigger>
  <PopoverContent>
    Place content here.
  </PopoverContent>
</Popover>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
