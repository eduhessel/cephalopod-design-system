import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card';
import { Button } from '../actions/button';
import { Input } from '../forms/input';
import { Label } from '../forms/label';

const meta = {
    title: 'Design System / Data Display / Tabs',
    component: Tabs,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A set of layered sections of content—known as tab panels—that are displayed one at a time.',
            },
        },
    },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <Tabs defaultValue="account" className="w-[400px]">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
                <Card>
                    <CardHeader>
                        <CardTitle>Account</CardTitle>
                        <CardDescription>
                            Make changes to your account here. Click save when you're done.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="space-y-1">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" defaultValue="Pedro Duarte" />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="username">Username</Label>
                            <Input id="username" defaultValue="@peduarte" />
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
                        <CardDescription>
                            Change your password here. After saving, you'll be logged out.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="space-y-1">
                            <Label htmlFor="current">Current password</Label>
                            <Input id="current" type="password" />
                        </div>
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
    ),
};

export const Vertical: Story = {
    render: () => (
        <Tabs defaultValue="account" className="flex w-[600px] gap-6">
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
                <TabsTrigger
                    value="settings"
                    className="justify-start w-full data-[state=active]:bg-muted data-[state=active]:shadow-none"
                >
                    Settings
                </TabsTrigger>
            </TabsList>
            <div className="flex-1">
                <TabsContent value="account" className="mt-0">
                    <Card>
                        <CardHeader>
                            <CardTitle>Account</CardTitle>
                            <CardDescription>Manage your account settings.</CardDescription>
                        </CardHeader>
                        <CardContent>Account content goes here.</CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="password" className="mt-0">
                    <Card>
                        <CardHeader>
                            <CardTitle>Password</CardTitle>
                            <CardDescription>Manage your password.</CardDescription>
                        </CardHeader>
                        <CardContent>Password content goes here.</CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="settings" className="mt-0">
                    <Card>
                        <CardHeader>
                            <CardTitle>Settings</CardTitle>
                            <CardDescription>Manage your app settings.</CardDescription>
                        </CardHeader>
                        <CardContent>Settings content goes here.</CardContent>
                    </Card>
                </TabsContent>
            </div>
        </Tabs>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Arrow keys to navigate between tabs. Home/End to jump to first/last tab.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses <code>role="tablist"</code>, <code>role="tab"</code>, and <code>role="tabpanel"</code>.
                </li>
                <li>
                    <strong>Focus Management:</strong> Focus follows the active tab.
                </li>
            </ul>
        </div>
    ),
};
