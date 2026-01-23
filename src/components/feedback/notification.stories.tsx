import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Notification } from './notification';

const meta = {
    title: 'Design System / Feedback / Notification',
    component: Notification,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A notification component for system-level messages, extending the Alert component with specific styles and close functionality.',
            },
        },
    },
    argTypes: {
        type: {
            control: 'select',
            options: ['default', 'success', 'error', 'info'],
        },
    },
} satisfies Meta<typeof Notification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        title: 'Notification Title',
        description: 'This is a notification message for the user.',
        type: 'default',
    },
};

export const Variants: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-[400px]">
            <Notification
                title="Success"
                description="Your changes have been saved successfully."
                type="success"
                onClose={() => { }}
            />
            <Notification
                title="Error"
                description="There was an error processing your request."
                type="error"
                onClose={() => { }}
            />
            <Notification
                title="Information"
                description="A new update is available for your account."
                type="info"
                onClose={() => { }}
            />
            <Notification
                title="Default"
                description="This is a standard notification message."
                type="default"
                onClose={() => { }}
            />
        </div>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>ARIA:</strong> Uses <code>role="alert"</code> to announce the message to screen readers.
                </li>
                <li>
                    <strong>Icons:</strong> Visual icons are paired with text for clear meaning.
                </li>
                <li>
                    <strong>Dismissal:</strong> Close button is accessible via keyboard and has a screen reader label.
                </li>
            </ul>
        </div>
    ),
};
