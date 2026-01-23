import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './checkbox';
import { Label } from './label';

const ControlledCheckbox = () => {
    const [checked, setChecked] = React.useState(false);

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Checkbox
                    id="controlled"
                    checked={checked}
                    onCheckedChange={(checked) => setChecked(checked === true)}
                />
                <Label htmlFor="controlled">
                    Controlled checkbox
                </Label>
            </div>
            <p className="text-sm text-muted-foreground">
                State: {checked ? 'Checked' : 'Unchecked'}
            </p>
        </div>
    );
};


const meta = {
    title: 'Design System / Forms / Checkbox',
    component: Checkbox,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        controls: { expanded: true },
        docs: {
            description: {
                component: 'A checkbox component for boolean selections. Supports checked, unchecked, and indeterminate states.',
            },
        },
    },
    argTypes: {
        checked: {
            control: 'boolean',
            description: 'Whether the checkbox is checked',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the checkbox is disabled',
        },
    },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    render: () => (
        <div className="flex items-center space-x-2">
            <Checkbox id="terms" />
            <Label htmlFor="terms">Accept terms and conditions</Label>
        </div>
    ),
};

// 3. States Showcase
export const States: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <div className="flex items-center space-x-2">
                <Checkbox id="unchecked" />
                <Label htmlFor="unchecked">Unchecked</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="checked" defaultChecked />
                <Label htmlFor="checked">Checked</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="indeterminate" checked="indeterminate" />
                <Label htmlFor="indeterminate">Indeterminate</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="disabled" disabled />
                <Label htmlFor="disabled" className="opacity-50">Disabled</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="disabled-checked" disabled defaultChecked />
                <Label htmlFor="disabled-checked" className="opacity-50">Disabled Checked</Label>
            </div>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 4. Playground (Interactive Controls)
export const Playground: Story = {
    render: (args) => (
        <div className="flex items-center space-x-2">
            <Checkbox id="playground" {...args} />
            <Label htmlFor="playground">Checkbox label</Label>
        </div>
    ),
    args: {
        disabled: false,
    },
};

// 5. Accessibility
export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Can be toggled with Space key when focused.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses proper checkbox role and aria-checked state.
                </li>
                <li>
                    <strong>Labels:</strong> Always associate with a label using htmlFor/id for larger click target.
                </li>
                <li>
                    <strong>Focus:</strong> Clear focus indicator via focus-visible ring.
                </li>
                <li>
                    <strong>Indeterminate:</strong> Supports indeterminate state for partial selections.
                </li>
            </ul>
        </div>
    ),
};

// 6. Usage Examples
export const UsageExamples: Story = {
    render: () => (
        <div className="space-y-8 w-96">
            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Terms Agreement</h4>
                <div className="flex items-center space-x-2">
                    <Checkbox id="terms-example" />
                    <Label htmlFor="terms-example">
                        I agree to the terms and conditions
                    </Label>
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Preferences</h4>
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="notifications" defaultChecked />
                        <Label htmlFor="notifications">Email notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="marketing" />
                        <Label htmlFor="marketing">Marketing emails</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="updates" defaultChecked />
                        <Label htmlFor="updates">Product updates</Label>
                    </div>
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Task List</h4>
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="task1" defaultChecked />
                        <Label htmlFor="task1" className="line-through opacity-50">
                            Complete project proposal
                        </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="task2" defaultChecked />
                        <Label htmlFor="task2" className="line-through opacity-50">
                            Review design mockups
                        </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="task3" />
                        <Label htmlFor="task3">
                            Implement new features
                        </Label>
                    </div>
                </div>
            </div>
        </div>
    ),
};

// Controlled Example
export const Controlled: Story = {
    render: () => <ControlledCheckbox />,

    parameters: {
        docs: {
            description: {
                story: 'Example of a controlled checkbox with React state.',
            },
        },
    },
};
