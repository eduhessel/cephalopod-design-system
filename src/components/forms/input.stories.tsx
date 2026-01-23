import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';
import { Label } from './label';
import { Mail, Search, Eye, EyeOff } from 'lucide-react';

const meta = {
    title: 'Design System / Forms / Input',
    component: Input,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        controls: { expanded: true },
        docs: {
            description: {
                component: 'A text input field component for forms. Supports various types, states, and can be composed with icons and labels.',
            },
        },
    },
    argTypes: {
        type: {
            control: 'select',
            options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
            description: 'The input type',
        },
        placeholder: {
            control: 'text',
            description: 'Placeholder text',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the input is disabled',
        },
    },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

const PasswordInputDemo = () => {
    const [showPassword, setShowPassword] = React.useState(false);

    return (
        <div className="w-80 space-y-2">
            <Label htmlFor="password-toggle">Password</Label>
            <div className="relative">
                <Input
                    id="password-toggle"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    className="pr-10"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
            </div>
        </div>
    );
};

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    args: {
        placeholder: 'Enter text...',
        type: 'text',
    },
};

// 3. Variants Showcase
export const Types: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-80">
            <Input type="text" placeholder="Text input" />
            <Input type="email" placeholder="Email input" />
            <Input type="password" placeholder="Password input" />
            <Input type="number" placeholder="Number input" />
            <Input type="search" placeholder="Search input" />
            <Input type="tel" placeholder="Phone input" />
            <Input type="url" placeholder="URL input" />
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 4. Sizes Showcase
export const Sizes: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-80">
            <Input placeholder="Small" className="h-8 text-sm" />
            <Input placeholder="Default" />
            <Input placeholder="Large" className="h-12 text-lg" />
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 5. States Showcase
export const States: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-80">
            <div>
                <Label>Default</Label>
                <Input placeholder="Default state" />
            </div>
            <div>
                <Label>Disabled</Label>
                <Input placeholder="Disabled state" disabled />
            </div>
            <div>
                <Label>With Value</Label>
                <Input defaultValue="Filled input" />
            </div>
            <div>
                <Label>Focus (click to see)</Label>
                <Input placeholder="Click to focus" />
            </div>
            <div>
                <Label className="text-destructive">Error State</Label>
                <Input placeholder="Error state" className="border-destructive focus-visible:ring-destructive" />
                <p className="text-sm text-destructive mt-1">This field is required</p>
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
        placeholder: 'Type something...',
        type: 'text',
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
                    <strong>Keyboard Navigation:</strong> Standard tab navigation. Focus indicators are visible via focus-visible ring.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses native HTML <code>input</code> element with proper type attributes.
                </li>
                <li>
                    <strong>Labels:</strong> Always pair with a <code>Label</code> component using htmlFor/id association.
                </li>
                <li>
                    <strong>Error States:</strong> Use aria-invalid and aria-describedby for error messages.
                </li>
            </ul>
        </div>
    ),
};

// 8. Usage Examples
export const UsageExamples: Story = {
    render: () => (
        <div className="space-y-8 w-96">
            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Login Form</h4>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="••••••••" />
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Search with Icon</h4>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search..." className="pl-10" />
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Email Input with Icon</h4>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="email" placeholder="Email" className="pl-10" />
                </div>
            </div>
        </div>
    ),
};

// Password Toggle Example
export const PasswordToggle: Story = {
    render: () => <PasswordInputDemo />,
    parameters: {
        docs: {
            description: {
                story: 'Example of a password input with a toggle to show/hide the password.',
            },
        },
    },
};

