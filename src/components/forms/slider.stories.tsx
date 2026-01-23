import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './slider';
import { Label } from './label';

const meta = {
    title: 'Design System / Forms / Slider',
    component: Slider,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        controls: { expanded: true },
        docs: {
            description: {
                component: 'A slider component for selecting a value or range from a continuous or discrete set of values.',
            },
        },
    },
    argTypes: {
        min: {
            control: 'number',
            description: 'Minimum value',
        },
        max: {
            control: 'number',
            description: 'Maximum value',
        },
        step: {
            control: 'number',
            description: 'Step increment',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the slider is disabled',
        },
    },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    render: () => (
        <div className="w-80">
            <Slider defaultValue={[50]} max={100} step={1} />
        </div>
    ),
};

// 3. Variants Showcase
export const Variants: Story = {
    render: () => (
        <div className="flex flex-col gap-8 w-80">
            <div className="space-y-2">
                <Label>Single Value</Label>
                <Slider defaultValue={[33]} max={100} step={1} />
            </div>
            <div className="space-y-2">
                <Label>Range</Label>
                <Slider defaultValue={[25, 75]} max={100} step={1} />
            </div>
            <div className="space-y-2">
                <Label>With Steps</Label>
                <Slider defaultValue={[50]} max={100} step={10} />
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
        <div className="flex flex-col gap-8 w-80">
            <div className="space-y-2">
                <Label>Default</Label>
                <Slider defaultValue={[50]} max={100} step={1} />
            </div>
            <div className="space-y-2">
                <Label className="opacity-50">Disabled</Label>
                <Slider defaultValue={[50]} max={100} step={1} disabled />
            </div>
            <div className="space-y-2">
                <Label>Min Value</Label>
                <Slider defaultValue={[0]} max={100} step={1} />
            </div>
            <div className="space-y-2">
                <Label>Max Value</Label>
                <Slider defaultValue={[100]} max={100} step={1} />
            </div>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 5. Playground (Interactive Controls)
export const Playground: Story = {
    render: (args) => (
        <div className="w-80">
            <Slider {...args} />
        </div>
    ),
    args: {
        defaultValue: [50],
        max: 100,
        step: 1,
        disabled: false,
    },
};

// 6. Accessibility
export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Arrow keys to adjust value, Home/End for min/max.
                </li>
                <li>
                    <strong>ARIA:</strong> Proper slider role with aria-valuemin, aria-valuemax, and aria-valuenow.
                </li>
                <li>
                    <strong>Labels:</strong> Always pair with a Label component for context.
                </li>
                <li>
                    <strong>Focus:</strong> Clear focus indicator on the thumb.
                </li>
                <li>
                    <strong>Value Display:</strong> Consider showing current value for better UX.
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
                <h4 className="font-medium">Volume Control</h4>
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label>Volume</Label>
                        <span className="text-sm text-muted-foreground">50%</span>
                    </div>
                    <Slider defaultValue={[50]} max={100} step={1} />
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Price Range</h4>
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <Label>Price Range</Label>
                        <span className="text-sm text-muted-foreground">$25 - $75</span>
                    </div>
                    <Slider defaultValue={[25, 75]} max={100} step={5} />
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Brightness</h4>
                <div className="space-y-2">
                    <Label>Screen Brightness</Label>
                    <Slider defaultValue={[75]} max={100} step={1} />
                </div>
            </div>
        </div>
    ),
};

// Controlled Example with Value Display
export const WithValueDisplay: Story = {
    render: () => {
        const ControlledSlider = () => {
            const [value, setValue] = React.useState([50]);

            return (
                <div className="w-80 space-y-4">
                    <div className="flex justify-between items-center">
                        <Label>Opacity</Label>
                        <span className="text-sm font-medium">{value[0]}%</span>
                    </div>
                    <Slider
                        value={value}
                        onValueChange={setValue}
                        max={100}
                        step={1}
                    />
                    <div
                        className="h-20 rounded-md bg-primary transition-opacity"
                        style={{ opacity: value[0] / 100 }}
                    />
                </div>
            );
        };

        return <ControlledSlider />;
    },
    parameters: {
        docs: {
            description: {
                story: 'Example of a controlled slider with live value display and visual feedback.',
            },
        },
    },
};
