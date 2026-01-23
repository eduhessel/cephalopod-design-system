import { Button } from "@/components/actions/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/data-display/card";
import { Badge } from "@/components/data-display/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/feedback/alert";
import { RadioGroup, RadioGroupItem } from "@/components/forms/radio-group";
import { Label } from "@/components/forms/label"; // Assuming Label is installed or we use standard label

export default function StyleguidePage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Design Tokens</h1>
                <p className="text-muted-foreground">
                    Core design elements including colors, typography, and spacing.
                </p>
            </div>

            {/* Colors */}
            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Colors</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Primary */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Primary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="h-24 rounded-md bg-primary w-full shadow-sm"></div>
                            <div className="flex justify-between text-sm">
                                <span className="font-medium">--primary</span>
                                <span className="text-muted-foreground">#FF5500</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Secondary */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Secondary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="h-24 rounded-md bg-secondary w-full shadow-sm border"></div>
                            <div className="flex justify-between text-sm">
                                <span className="font-medium">--secondary</span>
                                <span className="text-muted-foreground">#F1F5F9</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Destructive */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Destructive</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="h-24 rounded-md bg-destructive w-full shadow-sm"></div>
                            <div className="flex justify-between text-sm">
                                <span className="font-medium">--destructive</span>
                                <span className="text-muted-foreground">#EF4444</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Muted */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Muted</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="h-24 rounded-md bg-muted w-full shadow-sm border"></div>
                            <div className="flex justify-between text-sm">
                                <span className="font-medium">--muted</span>
                                <span className="text-muted-foreground">#F1F5F9</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Accent */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Accent</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="h-24 rounded-md bg-accent w-full shadow-sm border"></div>
                            <div className="flex justify-between text-sm">
                                <span className="font-medium">--accent</span>
                                <span className="text-muted-foreground">#F1F5F9</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Card</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="h-24 rounded-md bg-card w-full shadow-sm border"></div>
                            <div className="flex justify-between text-sm">
                                <span className="font-medium">--card</span>
                                <span className="text-muted-foreground">#FFFFFF</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <h3 className="text-xl font-medium mt-8">Semantic Colors</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                        <div className="h-16 rounded-md bg-success w-full shadow-sm"></div>
                        <div className="text-sm font-medium">Success</div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-16 rounded-md bg-warning w-full shadow-sm"></div>
                        <div className="text-sm font-medium">Warning</div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-16 rounded-md bg-info w-full shadow-sm"></div>
                        <div className="text-sm font-medium">Info</div>
                    </div>
                </div>
            </section>

            {/* Typography */}
            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Typography</h2>
                <div className="space-y-4 border p-6 rounded-lg bg-card">
                    <div>
                        <h1 className="text-4xl font-bold">Heading 1</h1>
                        <p className="text-sm text-muted-foreground">text-4xl font-bold</p>
                    </div>
                    <div>
                        <h2 className="text-3xl font-semibold">Heading 2</h2>
                        <p className="text-sm text-muted-foreground">text-3xl font-semibold</p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold">Heading 3</h3>
                        <p className="text-sm text-muted-foreground">text-2xl font-semibold</p>
                    </div>
                    <div>
                        <p className="text-base">Body text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                        <p className="text-sm text-muted-foreground">text-base</p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Muted text. Used for secondary information.</p>
                        <p className="text-sm text-muted-foreground">text-sm text-muted-foreground</p>
                    </div>
                </div>
            </section>

            {/* Radius */}
            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Border Radius</h2>
                <div className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-primary rounded-sm flex items-center justify-center text-primary-foreground text-xs">sm</div>
                    <div className="w-16 h-16 bg-primary rounded-md flex items-center justify-center text-primary-foreground text-xs">md</div>
                    <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-primary-foreground text-xs">lg</div>
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs">full</div>
                </div>
            </section>

            {/* Components */}
            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Components</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Buttons</h3>
                        <div className="flex flex-wrap gap-4">
                            <Button>Default</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="destructive">Destructive</Button>
                            <Button variant="outline">Outline</Button>
                            <Button variant="ghost">Ghost</Button>
                            <Button variant="link">Link</Button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Badges</h3>
                        <div className="flex flex-wrap gap-4">
                            <Badge>Default</Badge>
                            <Badge variant="secondary">Secondary</Badge>
                            <Badge variant="destructive">Destructive</Badge>
                            <Badge variant="outline">Outline</Badge>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Alerts</h3>
                        <Alert>
                            <AlertTitle>Heads up!</AlertTitle>
                            <AlertDescription>
                                You can add components to your app using the cli.
                            </AlertDescription>
                        </Alert>
                        <Alert variant="destructive">
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>
                                Your session has expired. Please log in again.
                            </AlertDescription>
                        </Alert>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">Radio Group</h3>
                        <RadioGroup defaultValue="option-one">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="option-one" id="option-one" />
                                <label htmlFor="option-one">Option One</label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="option-two" id="option-two" />
                                <label htmlFor="option-two">Option Two</label>
                            </div>
                        </RadioGroup>
                    </div>
                </div>
            </section>
        </div>
    );
}
