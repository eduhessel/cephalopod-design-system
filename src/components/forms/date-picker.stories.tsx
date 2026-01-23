import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from './date-picker';

const meta = {
    title: 'Design System / Forms / Date Picker',
    component: DatePicker,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component for selecting a date from a calendar.',
            },
        },
    },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
