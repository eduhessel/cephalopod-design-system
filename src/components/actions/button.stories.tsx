import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { fn } from '@storybook/test';

const meta = {
    title: 'Design System / Actions / Button',
    component: Button,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        controls: { expanded: true },
        docs: {
            description: {
                component: 'Displays a button or a component that looks like a button.',
            },
        },
    },
    args: {
        onClick: fn(),
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
            description: 'The visual style of the button',
        },
        size: {
            control: 'select',
            options: ['default', 'sm', 'lg', 'icon'],
            description: 'The size of the button',
        },
        asChild: {
            control: 'boolean',
            description: 'Change the underlying element to the child element',
            table: {
                disable: true,
            },
        },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    args: {
        children: 'Button',
        variant: 'default',
        size: 'default',
    },
};

// 3. Variants Showcase
export const Variants: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4 items-center">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 4. Sizes Showcase
export const Sizes: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4 items-center">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon">
                <span className="h-4 w-4">icon</span>
            </Button>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 5. States Showcase
export const States: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <div className="flex gap-4 items-center">
                <Button>Default</Button>
                <Button disabled>Disabled</Button>
            </div>
            <div className="flex gap-4 items-center">
                <Button className="hover:bg-primary/90">Hover (Simulated)</Button>
                <Button className="focus-visible:ring-2">Focus</Button>
            </div>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 6. Playground (Interactive Controls)
export const Playground: Story = {
    args: {
        children: 'Playground Button',
        variant: 'default',
        size: 'default',
        disabled: false,
    },
};

// 7. Accessibility
export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Supports standard tab navigation. Focus indicators are visible.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses standard HTML <code>button</code> element, so no extra ARIA roles are needed unless acting as a toggle.
                </li>
                <li>
                    <strong>Contrast:</strong> All variants meet WCAG AA contrast ratios.
                </li>
            </ul>
        </div>
    ),
};

// 8. Usage Examples
export const UsageExamples: Story = {
    render: () => (
        <div className="space-y-8">
            <div className="p-4 border rounded-lg space-y-4">
                <h4 className="font-medium">In a Card</h4>
                <div className="p-4 border rounded shadow-sm bg-card text-card-foreground">
                    <h5 className="font-bold">Delete Project</h5>
                    <p className="text-sm text-muted-foreground mb-4">Are you sure you want to delete this project?</p>
                    <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button variant="destructive">Delete</Button>
                    </div>
                </div>
            </div>
        </div>
    ),
};
