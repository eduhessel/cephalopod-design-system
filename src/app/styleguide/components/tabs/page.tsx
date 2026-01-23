"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/data-display/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/data-display/card";
import { Button } from "@/components/actions/button";
import { Input } from "@/components/forms/input";
import { Label } from "@/components/forms/label";

export default function TabsPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Tabs</h1>
                <p className="text-muted-foreground">
                    A set of layered sections of content displayed one at a time.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Horizontal</h2>
                <Tabs defaultValue="account" className="w-full max-w-[400px]">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="account">Account</TabsTrigger>
                        <TabsTrigger value="password">Password</TabsTrigger>
                    </TabsList>
                    <TabsContent value="account">
                        <Card>
                            <CardHeader>
                                <CardTitle>Account</CardTitle>
                                <CardDescription>Manage your account settings.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="space-y-1">
                                    <Label htmlFor="name">Name</Label>
                                    <Input id="name" defaultValue="Pedro Duarte" />
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button>Save changes</Button>
                            </CardFooter>
                        </Card>
                    </TabsContent>
                    <TabsContent value="password">
                        <Card>
                            <CardHeader>
                                <CardTitle>Password</CardTitle>
                                <CardDescription>Change your password here.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="space-y-1">
                                    <Label htmlFor="new">New password</Label>
                                    <Input id="new" type="password" />
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button>Save password</Button>
                            </CardFooter>
                        </Card>
                    </TabsContent>
                </Tabs>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Vertical</h2>
                <Tabs defaultValue="account" className="flex w-full max-w-[600px] gap-6">
                    <TabsList className="flex flex-col h-auto w-48 bg-transparent p-0 gap-1">
                        <TabsTrigger
                            value="account"
                            className="justify-start w-full data-[state=active]:bg-muted data-[state=active]:shadow-none"
                        >
                            Account
                        </TabsTrigger>
                        <TabsTrigger
                            value="password"
                            className="justify-start w-full data-[state=active]:bg-muted data-[state=active]:shadow-none"
                        >
                            Password
                        </TabsTrigger>
                    </TabsList>
                    <div className="flex-1">
                        <TabsContent value="account" className="mt-0">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Account</CardTitle>
                                    <CardDescription>Account settings.</CardDescription>
                                </CardHeader>
                                <CardContent>Content for account.</CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="password" className="mt-0">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Password</CardTitle>
                                    <CardDescription>Password settings.</CardDescription>
                                </CardHeader>
                                <CardContent>Content for password.</CardContent>
                            </Card>
                        </TabsContent>
                    </div>
                </Tabs>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/data-display/tabs"

<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Account content.</TabsContent>
  <TabsContent value="password">Password content.</TabsContent>
</Tabs>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
