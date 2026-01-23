import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Toaster } from './sonner';
import { Button } from '../actions/button';
import { toast } from 'sonner';

const meta = {
    title: 'Design System / Feedback / Sonner',
    component: Toaster,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A toast notification system built on Sonner. Use the `toast()` function to trigger notifications.',
            },
        },
    },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <div>
            <Toaster />
            <Button onClick={() => toast('Event has been created')}>
                Show Toast
            </Button>
        </div>
    ),
};

export const Variants: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            <Toaster />
            <Button variant="outline" onClick={() => toast.success('Success: Operation completed')}>
                Success
            </Button>
            <Button variant="outline" onClick={() => toast.error('Error: Something went wrong')}>
                Error
            </Button>
            <Button variant="outline" onClick={() => toast.info('Info: New update available')}>
                Info
            </Button>
            <Button variant="outline" onClick={() => toast.warning('Warning: Check your settings')}>
                Warning
            </Button>
        </div>
    ),
};

export const WithAction: Story = {
    render: () => (
        <div>
            <Toaster />
            <Button
                onClick={() =>
                    toast('Event has been created', {
                        description: 'Monday, January 3, 2024 at 9:00 AM',
                        action: {
                            label: 'Undo',
                            onClick: () => console.log('Undo'),
                        },
                    })
                }
            >
                Show with Action
            </Button>
        </div>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>ARIA Live Regions:</strong> Automatically uses <code>aria-live</code> to announce notifications to screen readers.
                </li>
                <li>
                    <strong>Focus Management:</strong> Toasts do not steal focus, allowing users to continue their work uninterrupted.
                </li>
                <li>
                    <strong>Keyboard Navigation:</strong> Users can navigate to actions within toasts if provided.
                </li>
                <li>
                    <strong>Duration:</strong> Toasts remain visible long enough for users to read, and can be dismissed manually.
                </li>
            </ul>
        </div>
    ),
};
