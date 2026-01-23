import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { ButtonGroup, CompactButton, FancyButton, LinkButton } from './button-variants';
import { Mail, Plus, Trash } from 'lucide-react';

const meta = {
    title: 'Design System / Actions / Button Variants',
    component: Button,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Specialized button variants for different use cases.',
            },
        },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Group: Story = {
    render: () => (
        <div className="space-y-4">
            <ButtonGroup>
                <Button variant="outline">Left</Button>
                <Button variant="outline">Middle</Button>
                <Button variant="outline">Right</Button>
            </ButtonGroup>
            <ButtonGroup orientation="vertical">
                <Button variant="outline">Top</Button>
                <Button variant="outline">Middle</Button>
                <Button variant="outline">Bottom</Button>
            </ButtonGroup>
        </div>
    ),
};

export const Compact: Story = {
    render: () => (
        <div className="flex gap-4 items-center">
            <CompactButton>Compact</CompactButton>
            <CompactButton variant="outline">Outline</CompactButton>
            <CompactButton variant="secondary" size="icon">
                <Plus className="size-4" />
            </CompactButton>
        </div>
    ),
};

export const Fancy: Story = {
    render: () => (
        <div className="flex gap-4">
            <FancyButton>Fancy Button</FancyButton>
            <FancyButton size="lg">Large Fancy</FancyButton>
        </div>
    ),
};

export const Link: Story = {
    render: () => (
        <div className="flex gap-4 items-center">
            <LinkButton>Click here</LinkButton>
            <span className="text-sm text-muted-foreground">or</span>
            <LinkButton className="text-destructive">Delete account</LinkButton>
        </div>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Role:</strong> Buttons use the <code>button</code> element.
                </li>
                <li>
                    <strong>Keyboard:</strong> Accessible via Space and Enter keys.
                </li>
                <li>
                    <strong>Labels:</strong> Icon-only buttons should have an <code>aria-label</code>.
                </li>
            </ul>
        </div>
    ),
};
