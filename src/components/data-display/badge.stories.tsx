import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './badge';
import { StatusBadge, Tag } from './badge-variants';

const meta = {
    title: 'Design System / Data Display / Badge',
    component: Badge,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Small status descriptors for UI elements.',
            },
        },
    },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        children: 'Badge',
        variant: 'default',
    },
};

export const Variants: Story = {
    render: () => (
        <div className="flex gap-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
        </div>
    ),
};

export const Status: Story = {
    render: () => (
        <div className="flex gap-4">
            <StatusBadge status="success">Active</StatusBadge>
            <StatusBadge status="warning">Pending</StatusBadge>
            <StatusBadge status="error">Failed</StatusBadge>
            <StatusBadge status="info">Processing</StatusBadge>
            <StatusBadge status="default">Offline</StatusBadge>
        </div>
    ),
};

export const Tags: Story = {
    render: () => (
        <div className="flex gap-4">
            <Tag>React</Tag>
            <Tag>TypeScript</Tag>
            <Tag>Tailwind</Tag>
            <Tag>Next.js</Tag>
        </div>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Contrast:</strong> Ensure text color has sufficient contrast against the background.
                </li>
                <li>
                    <strong>Meaning:</strong> Don't rely solely on color to convey meaning; use text labels.
                </li>
            </ul>
        </div>
    ),
};
