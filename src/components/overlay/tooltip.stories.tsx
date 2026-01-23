import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from './tooltip';
import { Button } from '../actions/button';
import { Info } from 'lucide-react';

const meta = {
    title: 'Design System / Overlay / Tooltip',
    component: Tooltip,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.',
            },
        },
    },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="outline">Hover me</Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Add to library</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    ),
};

export const Variants: Story = {
    render: () => (
        <TooltipProvider>
            <div className="flex gap-4">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="outline">Top</Button>
                    </TooltipTrigger>
                    <TooltipContent side="top">
                        <p>Tooltip on top</p>
                    </TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="outline">Bottom</Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                        <p>Tooltip on bottom</p>
                    </TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="outline">Left</Button>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                        <p>Tooltip on left</p>
                    </TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button variant="outline">Right</Button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                        <p>Tooltip on right</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
    ),
};

export const WithIcon: Story = {
    render: () => (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Info className="h-4 w-4" />
                        <span className="sr-only">Info</span>
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>More information about this feature</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Focus:</strong> Tooltips appear on keyboard focus and disappear on blur.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses <code>role="tooltip"</code> and <code>aria-describedby</code> to associate the tooltip with its trigger.
                </li>
                <li>
                    <strong>Dismissal:</strong> Can be dismissed by pressing the Escape key.
                </li>
                <li>
                    <strong>Delay:</strong> Includes a small delay before appearing to prevent accidental triggers while moving the mouse.
                </li>
            </ul>
        </div>
    ),
};
