import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from './select';
import { Label } from './label';

const meta = {
    title: 'Design System / Forms / Select',
    component: Select,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        controls: { expanded: true },
        docs: {
            description: {
                component: 'A dropdown select component for choosing from a list of options. Built on Radix UI with full keyboard navigation support.',
            },
        },
    },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    render: () => (
        <Select>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
                <SelectItem value="orange">Orange</SelectItem>
            </SelectContent>
        </Select>
    ),
};

// 3. Sizes Showcase
export const Sizes: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <div>
                <Label>Small</Label>
                <Select>
                    <SelectTrigger size="sm" className="w-[180px]">
                        <SelectValue placeholder="Small select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Option 1</SelectItem>
                        <SelectItem value="2">Option 2</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Label>Default</Label>
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Default select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Option 1</SelectItem>
                        <SelectItem value="2">Option 2</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 4. States Showcase
export const States: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-80">
            <div>
                <Label>Default</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Option 1</SelectItem>
                        <SelectItem value="2">Option 2</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Label>With Value</Label>
                <Select defaultValue="2">
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Option 1</SelectItem>
                        <SelectItem value="2">Option 2</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Label className="opacity-50">Disabled</Label>
                <Select disabled>
                    <SelectTrigger>
                        <SelectValue placeholder="Disabled select" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Option 1</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 5. Playground (Interactive Controls)
export const Playground: Story = {
    render: () => (
        <Select>
            <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Choose an option" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="option1">Option 1</SelectItem>
                <SelectItem value="option2">Option 2</SelectItem>
                <SelectItem value="option3">Option 3</SelectItem>
            </SelectContent>
        </Select>
    ),
};

// 6. Accessibility
export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Arrow keys to navigate, Enter/Space to select, Escape to close.
                </li>
                <li>
                    <strong>ARIA:</strong> Proper combobox role with aria-expanded and aria-controls.
                </li>
                <li>
                    <strong>Labels:</strong> Always pair with a Label component for screen readers.
                </li>
                <li>
                    <strong>Focus Management:</strong> Focus returns to trigger after selection.
                </li>
                <li>
                    <strong>Type-ahead:</strong> Supports typing to quickly find options.
                </li>
            </ul>
        </div>
    ),
};

// 7. Usage Examples
export const UsageExamples: Story = {
    render: () => (
        <div className="space-y-8 w-96">
            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Form Field</h4>
                <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select>
                        <SelectTrigger id="country">
                            <SelectValue placeholder="Select a country" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="us">United States</SelectItem>
                            <SelectItem value="ca">Canada</SelectItem>
                            <SelectItem value="mx">Mexico</SelectItem>
                            <SelectItem value="br">Brazil</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Grouped Options</h4>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a timezone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>North America</SelectLabel>
                            <SelectItem value="est">Eastern Standard Time</SelectItem>
                            <SelectItem value="cst">Central Standard Time</SelectItem>
                            <SelectItem value="pst">Pacific Standard Time</SelectItem>
                        </SelectGroup>
                        <SelectGroup>
                            <SelectLabel>Europe</SelectLabel>
                            <SelectItem value="gmt">Greenwich Mean Time</SelectItem>
                            <SelectItem value="cet">Central European Time</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </div>
    ),
};
