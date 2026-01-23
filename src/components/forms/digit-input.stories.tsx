import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { DigitInput } from './digit-input';

const meta = {
    title: 'Design System / Forms / Digit Input',
    component: DigitInput,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component for entering multi-digit codes like OTP or verification codes.',
            },
        },
    },
} satisfies Meta<typeof DigitInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const DigitInputDemo = ({ length = 6 }: { length?: number }) => {
    const [value, setValue] = React.useState('');
    return (
        <div className="space-y-4">
            <DigitInput value={value} onChange={setValue} length={length} />
            <div className="text-sm">Value: <span className="font-mono">{value}</span></div>
        </div>
    );
};

export const Primary: Story = {
    render: () => <DigitInputDemo length={6} />,
};

export const Short: Story = {
    render: () => <DigitInputDemo length={4} />,
};

