import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './switch';
import { Label } from './label';

const ControlledSwitch = () => {
    const [enabled, setEnabled] = React.useState(false);

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Switch
                    id="controlled-switch"
                    checked={enabled}
                    onCheckedChange={setEnabled}
                />
                <Label htmlFor="controlled-switch">
                    Feature enabled
                </Label>
            </div>
            <p className="text-sm text-muted-foreground">
                State: {enabled ? 'Enabled' : 'Disabled'}
            </p>
        </div>
    );
};


const meta = {
    title: 'Design System / Forms / Switch',
    component: Switch,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        controls: { expanded: true },
        docs: {
            description: {
                component: 'A toggle switch component for binary on/off states. Provides a more visual alternative to checkboxes for settings.',
            },
        },
    },
    argTypes: {
        checked: {
            control: 'boolean',
            description: 'Whether the switch is checked',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the switch is disabled',
        },
    },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    render: () => (
        <div className="flex items-center space-x-2">
            <Switch id="airplane-mode" />
            <Label htmlFor="airplane-mode">Airplane Mode</Label>
        </div>
    ),
};

// 3. States Showcase
export const States: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <div className="flex items-center space-x-2">
                <Switch id="off" />
                <Label htmlFor="off">Off</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="on" defaultChecked />
                <Label htmlFor="on">On</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="disabled-off" disabled />
                <Label htmlFor="disabled-off" className="opacity-50">Disabled Off</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="disabled-on" disabled defaultChecked />
                <Label htmlFor="disabled-on" className="opacity-50">Disabled On</Label>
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
            <Switch id="playground" {...args} />
            <Label htmlFor="playground">Toggle switch</Label>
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
                    <strong>ARIA:</strong> Uses proper switch role and aria-checked state.
                </li>
                <li>
                    <strong>Labels:</strong> Always associate with a label using htmlFor/id for larger click target.
                </li>
                <li>
                    <strong>Focus:</strong> Clear focus indicator via focus-visible ring.
                </li>
                <li>
                    <strong>Visual Feedback:</strong> Animated transition provides clear state change feedback.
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
                <h4 className="font-medium">Settings Panel</h4>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="notifications-switch">Push Notifications</Label>
                        <Switch id="notifications-switch" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="location-switch">Location Services</Label>
                        <Switch id="location-switch" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="analytics-switch">Analytics</Label>
                        <Switch id="analytics-switch" defaultChecked />
                    </div>
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Privacy Settings</h4>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label htmlFor="public-profile">Public Profile</Label>
                            <p className="text-sm text-muted-foreground">
                                Make your profile visible to everyone
                            </p>
                        </div>
                        <Switch id="public-profile" />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label htmlFor="show-email">Show Email</Label>
                            <p className="text-sm text-muted-foreground">
                                Display your email on your profile
                            </p>
                        </div>
                        <Switch id="show-email" />
                    </div>
                </div>
            </div>
        </div>
    ),
};

// Controlled Example
export const Controlled: Story = {
    render: () => <ControlledSwitch />,

    parameters: {
        docs: {
            description: {
                story: 'Example of a controlled switch with React state.',
            },
        },
    },
};
