import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from './popover';
import { Button } from '../actions/button';
import { Input } from '../forms/input';
import { Label } from '../forms/label';
import { Settings2 } from 'lucide-react';

const meta = {
    title: 'Design System / Overlay / Popover',
    component: Popover,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays rich content in a portal, triggered by a button.',
            },
        },
    },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline">Open popover</Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Dimensions</h4>
                        <p className="text-sm text-muted-foreground">
                            Set the dimensions for the layer.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="width">Width</Label>
                            <Input
                                id="width"
                                defaultValue="100%"
                                className="col-span-2 h-8"
                            />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="maxWidth">Max. width</Label>
                            <Input
                                id="maxWidth"
                                defaultValue="300px"
                                className="col-span-2 h-8"
                            />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="height">Height</Label>
                            <Input
                                id="height"
                                defaultValue="25px"
                                className="col-span-2 h-8"
                            />
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="maxHeight">Max. height</Label>
                            <Input
                                id="maxHeight"
                                defaultValue="none"
                                className="col-span-2 h-8"
                            />
                        </div>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
};

export const WithIcon: Story = {
    render: () => (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" size="icon">
                    <Settings2 className="h-4 w-4" />
                    <span className="sr-only">Settings</span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Settings</h4>
                        <p className="text-sm text-muted-foreground">
                            Configure your preferences.
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button variant="outline" className="w-full">Reset</Button>
                        <Button className="w-full">Save</Button>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Fully navigable via keyboard.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses <code>role="dialog"</code> or <code>role="menu"</code> depending on content.
                </li>
                <li>
                    <strong>Focus Management:</strong> Focus is moved to the popover when opened and returned to the trigger when closed.
                </li>
                <li>
                    <strong>Dismissal:</strong> Can be closed by clicking outside or pressing Escape.
                </li>
            </ul>
        </div>
    ),
};
