import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { SegmentedControl } from './segmented-control';

const meta = {
    title: 'Design System / Forms / Segmented Control',
    component: SegmentedControl,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A linear set of two or more segments, each of which functions as a mutually exclusive button.',
            },
        },
    },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
];

const SegmentedControlWrapper = (args: any) => {
    const [value, setValue] = React.useState('daily');
    return (
        <SegmentedControl
            {...args}
            value={value}
            onValueChange={(val: any) => val && setValue(val)}
        />
    );
};

export const Primary: Story = {
    args: {
        options: options,
        type: 'single' as any,
    },
    render: (args) => <SegmentedControlWrapper {...args} />,
};

export const FullWidth: Story = {
    args: {
        options: options,
        type: 'single' as any,
    },
    render: (args) => (
        <div className="w-[400px]">
            <SegmentedControlWrapper {...args} className="w-full" />
        </div>
    ),
};

