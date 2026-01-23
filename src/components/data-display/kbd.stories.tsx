import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Kbd } from './kbd';

const meta = {
    title: 'Design System / Data Display / Kbd',
    component: Kbd,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component for displaying keyboard shortcuts.',
            },
        },
    },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <div className="flex gap-2 items-center">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
        </div>
    ),
};

export const Combinations: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <div className="flex gap-1 items-center">
                <Kbd>Ctrl</Kbd> + <Kbd>C</Kbd>
            </div>
            <div className="flex gap-1 items-center">
                <Kbd>Shift</Kbd> + <Kbd>Alt</Kbd> + <Kbd>F</Kbd>
            </div>
        </div>
    ),
};
