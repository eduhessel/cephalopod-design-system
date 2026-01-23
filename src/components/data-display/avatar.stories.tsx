import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { AvatarGroup, AvatarGroupCompact } from './avatar-group';

const meta = {
    title: 'Design System / Data Display / Avatar',
    component: Avatar,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'An image element with a fallback for representing the user.',
            },
        },
    },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
        </Avatar>
    ),
};

export const Variants: Story = {
    render: () => (
        <div className="flex gap-4 items-center">
            <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
                <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <Avatar className="rounded-md">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        </div>
    ),
};

export const Sizes: Story = {
    render: () => (
        <div className="flex gap-4 items-end">
            <Avatar className="size-6">
                <AvatarFallback className="text-[10px]">SM</AvatarFallback>
            </Avatar>
            <Avatar className="size-8">
                <AvatarFallback className="text-xs">MD</AvatarFallback>
            </Avatar>
            <Avatar className="size-12">
                <AvatarFallback className="text-base">LG</AvatarFallback>
            </Avatar>
            <Avatar className="size-16">
                <AvatarFallback className="text-xl">XL</AvatarFallback>
            </Avatar>
        </div>
    ),
};

export const Group: Story = {
    render: () => (
        <div className="space-y-8">
            <div className="space-y-2">
                <h4 className="text-sm font-medium">Standard Group</h4>
                <AvatarGroup>
                    <Avatar><AvatarImage src="https://github.com/shadcn.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/leerob.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/evilrabbit.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/rauchg.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/vercel.png" /></Avatar>
                </AvatarGroup>
            </div>
            <div className="space-y-2">
                <h4 className="text-sm font-medium">Compact Group</h4>
                <AvatarGroupCompact>
                    <Avatar><AvatarImage src="https://github.com/shadcn.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/leerob.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/evilrabbit.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/rauchg.png" /></Avatar>
                </AvatarGroupCompact>
            </div>
            <div className="space-y-2">
                <h4 className="text-sm font-medium">Large Group</h4>
                <AvatarGroup size="lg">
                    <Avatar><AvatarImage src="https://github.com/shadcn.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/leerob.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/evilrabbit.png" /></Avatar>
                    <Avatar><AvatarImage src="https://github.com/rauchg.png" /></Avatar>
                </AvatarGroup>
            </div>
        </div>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Alt Text:</strong> <code>AvatarImage</code> should always have an <code>alt</code> attribute.
                </li>
                <li>
                    <strong>Fallback:</strong> <code>AvatarFallback</code> is rendered when the image fails to load or is not provided.
                </li>
                <li>
                    <strong>Decorative:</strong> If the avatar is purely decorative, use an empty <code>alt</code> attribute.
                </li>
            </ul>
        </div>
    ),
};
