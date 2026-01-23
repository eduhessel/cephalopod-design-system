import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Rating } from './rating';

const meta = {
    title: 'Design System / Data Display / Rating',
    component: Rating,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A rating component for collecting user feedback or displaying scores.',
            },
        },
    },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

const RatingDemo = () => {
    const [value, setValue] = React.useState(3);
    return <Rating value={value} onValueChange={setValue} />;
};

export const Primary: Story = {
    render: () => <RatingDemo />,
};

export const Readonly: Story = {
    args: {
        value: 4,
        readonly: true,
    },
};

export const CustomMax: Story = {
    args: {
        value: 7,
        max: 10,
    },
};

