import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { FileUpload } from './file-upload';

const meta = {
    title: 'Design System / Forms / File Upload',
    component: FileUpload,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component for uploading files with drag and drop support.',
            },
        },
    },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        onFilesChange: (files) => console.log('Files changed:', files),
    },
};

export const Multiple: Story = {
    args: {
        multiple: true,
        onFilesChange: (files) => console.log('Files changed:', files),
    },
};

export const ImagesOnly: Story = {
    args: {
        accept: 'image/*',
        onFilesChange: (files) => console.log('Files changed:', files),
    },
};
