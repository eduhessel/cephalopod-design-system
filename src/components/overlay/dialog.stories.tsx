import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from './dialog';
import { Button } from '../actions/button';
import { Input } from '../forms/input';
import { Label } from '../forms/label';

const meta = {
    title: 'Design System / Overlay / Dialog',
    component: Dialog,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.',
            },
        },
    },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">Edit Profile</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                        Make changes to your profile here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" value="Pedro Duarte" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="username" className="text-right">
                            Username
                        </Label>
                        <Input id="username" value="@peduarte" className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Save changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Focus Trapping:</strong> Focus is trapped within the dialog when open.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses <code>role="dialog"</code> and <code>aria-modal="true"</code>.
                </li>
                <li>
                    <strong>Dismissal:</strong> Can be closed by clicking the overlay, pressing Escape, or clicking the close button.
                </li>
                <li>
                    <strong>Labels:</strong> <code>DialogTitle</code> and <code>DialogDescription</code> provide accessible names and descriptions.
                </li>
            </ul>
        </div>
    ),
};
