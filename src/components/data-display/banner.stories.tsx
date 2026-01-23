import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Banner } from './banner';

const meta = {
    title: 'Design System / Displaying Data / Banner',
    component: Banner,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component: 'A top-level notification banner for important system messages.',
            },
        },
    },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        children: 'This is a system-wide notification banner.',
        variant: 'default',
        title: 'Attention',
    },
};

export const Variants: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <Banner variant="success" title="Success">
                Your subscription has been renewed successfully.
            </Banner>
            <Banner variant="warning" title="Warning">
                Your account will expire in 3 days. Please renew soon.
            </Banner>
            <Banner variant="error" title="Error">
                There was a problem processing your last payment.
            </Banner>
            <Banner variant="info" title="Information">
                A new version of the design system is now available.
            </Banner>
        </div>
    ),
};

export const Dismissible: Story = {
    args: {
        children: 'You can close this banner by clicking the X button.',
        variant: 'info',
        onClose: () => alert('Banner closed'),
    },
};

export const Accessibility: Story = {
    render: () => (
        <div className="p-8 space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Role:</strong> Uses <code>role="alert"</code> for critical messages.
                </li>
                <li>
                    <strong>Contrast:</strong> Background colors are chosen to ensure text readability.
                </li>
                <li>
                    <strong>Dismissal:</strong> Close button has a screen reader label.
                </li>
            </ul>
        </div>
    ),
};
