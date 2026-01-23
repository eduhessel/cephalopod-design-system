import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Hint } from './hint';

const meta = {
    title: 'Design System / Typography / Hint',
    component: Hint,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component for displaying helper text or validation messages below form fields.',
            },
        },
    },
} satisfies Meta<typeof Hint>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        children: 'This is a helper message for the input field.',
        variant: 'default',
    },
};

export const Error: Story = {
    args: {
        children: 'This field is required.',
        variant: 'error',
    },
};

export const Success: Story = {
    args: {
        children: 'Username is available.',
        variant: 'success',
    },
};
