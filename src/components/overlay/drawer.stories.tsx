import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from './drawer';
import { Button } from '../actions/button';

const meta = {
    title: 'Design System / Overlay / Drawer',
    component: Drawer,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A drawer component for mobile-friendly overlays that slide in from the edge of the screen.',
            },
        },
    },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <Drawer>
            <DrawerTrigger asChild>
                <Button variant="outline">Open Drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
                <div className="mx-auto w-full max-w-sm">
                    <DrawerHeader>
                        <DrawerTitle>Move Goal</DrawerTitle>
                        <DrawerDescription>Set your daily activity goal.</DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 pb-0">
                        <div className="flex items-center justify-center space-x-2">
                            <div className="flex-1 text-center">
                                <div className="text-7xl font-bold tracking-tighter">350</div>
                                <div className="text-[0.70rem] uppercase text-muted-foreground">
                                    Calories/day
                                </div>
                            </div>
                        </div>
                    </div>
                    <DrawerFooter>
                        <Button>Submit</Button>
                        <DrawerClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DrawerClose>
                    </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Focus Trapping:</strong> Focus is trapped within the drawer when open.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses <code>role="dialog"</code> and <code>aria-modal="true"</code>.
                </li>
                <li>
                    <strong>Dismissal:</strong> Can be closed by clicking the overlay, pressing Escape, or dragging down (on mobile).
                </li>
                <li>
                    <strong>Labels:</strong> <code>DrawerTitle</code> and <code>DrawerDescription</code> provide accessible names and descriptions.
                </li>
            </ul>
        </div>
    ),
};
