import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card';
import { Button } from '../actions/button';
import { Input } from '../forms/input'; // Assuming Input exists or we simulate it
import { Label } from '../forms/label';

const meta = {
    title: 'Design System / Data Display / Card',
    component: Card,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays a card with header, content, and footer.',
            },
        },
    },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    render: (args) => (
        <Card className="w-[350px]" {...args}>
            <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card Description</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Card Content</p>
            </CardContent>
            <CardFooter>
                <p>Card Footer</p>
            </CardFooter>
        </Card>
    ),
};

// 3. Variants Showcase
// Card doesn't usually have variants like Button, but we can show different compositions.
export const Variants: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4 items-start">
            <Card className="w-[300px]">
                <CardHeader>
                    <CardTitle>Simple Card</CardTitle>
                </CardHeader>
                <CardContent>
                    Just some content here.
                </CardContent>
            </Card>

            <Card className="w-[300px]">
                <CardHeader>
                    <CardTitle>With Footer</CardTitle>
                </CardHeader>
                <CardContent>
                    Content goes here.
                </CardContent>
                <CardFooter>
                    <Button>Action</Button>
                </CardFooter>
            </Card>
        </div>
    ),
};

// 8. Usage Examples
export const UsageExamples: Story = {
    render: () => (
        <div className="space-y-8">
            <div className="space-y-4">
                <h3 className="text-lg font-medium">Login Form</h3>
                <Card className="w-[350px]">
                    <CardHeader>
                        <CardTitle>Login</CardTitle>
                        <CardDescription>Enter your credentials to access your account.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form>
                            <div className="grid w-full items-center gap-4">
                                <div className="flex flex-col space-y-1.5">
                                    <Label htmlFor="email">Email</Label>
                                    <input id="email" placeholder="name@example.com" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                                </div>
                                <div className="flex flex-col space-y-1.5">
                                    <Label htmlFor="password">Password</Label>
                                    <input id="password" type="password" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <Button variant="outline">Cancel</Button>
                        <Button>Login</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    ),
};

// 7. Accessibility
export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Structure:</strong> Uses semantic HTML (divs with classes) but relies on proper heading hierarchy within <code>CardTitle</code>.
                </li>
                <li>
                    <strong>Focus:</strong> Interactive elements inside the card (buttons, inputs) maintain standard focus behavior.
                </li>
            </ul>
        </div>
    ),
};
