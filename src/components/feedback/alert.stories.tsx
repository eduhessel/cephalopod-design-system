import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Alert, AlertTitle, AlertDescription } from './alert';
import { Terminal, AlertCircle } from 'lucide-react';

const meta = {
    title: 'Design System / Feedback / Alert',
    component: Alert,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays a callout for user attention.',
            },
        },
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'destructive'],
            description: 'The visual style of the alert',
        },
    },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    render: (args) => (
        <Alert {...args} className="w-[400px]">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
                You can add components to your app using the cli.
            </AlertDescription>
        </Alert>
    ),
    args: {
        variant: 'default',
    },
};

// 3. Variants Showcase
export const Variants: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-[400px]">
            <Alert variant="default">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Default Alert</AlertTitle>
                <AlertDescription>
                    This is a default alert for general information.
                </AlertDescription>
            </Alert>

            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Destructive Alert</AlertTitle>
                <AlertDescription>
                    This is a destructive alert for errors or critical warnings.
                </AlertDescription>
            </Alert>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 6. Playground (Interactive Controls)
export const Playground: Story = {
    render: (args) => (
        <Alert {...args} className="w-[400px]">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Alert Title</AlertTitle>
            <AlertDescription>
                Alert description goes here.
            </AlertDescription>
        </Alert>
    ),
    args: {
        variant: 'default',
    },
};

// 7. Accessibility
export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Role:</strong> Uses <code>role="alert"</code> for destructive alerts (via <code>variant="destructive"</code> usually implies urgency) or standard div structure.
                </li>
                <li>
                    <strong>Icons:</strong> Icons should be decorative or have appropriate aria-labels if they convey meaning not present in text.
                </li>
            </ul>
        </div>
    ),
};
