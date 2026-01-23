import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { ColorPicker } from './color-picker';

const meta = {
    title: 'Design System / Forms / Color Picker',
    component: ColorPicker,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component for selecting a color.',
            },
        },
    },
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const ColorPickerDemo = () => {
    const [color, setColor] = React.useState('#3b82f6');
    return (
        <div className="space-y-4">
            <ColorPicker
                label="Select a color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
            />
            <div className="text-sm">Selected: <span className="font-mono">{color}</span></div>
        </div>
    );
};

export const Primary: Story = {
    render: () => <ColorPickerDemo />,
};

