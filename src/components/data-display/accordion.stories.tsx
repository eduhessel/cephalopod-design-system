import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from './accordion';

const meta = {
    title: 'Design System / Data Display / Accordion',
    component: Accordion,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A vertically stacked set of interactive headings that each reveal a section of content.',
            },
        },
    },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        type: 'single',
        collapsible: true,
    },
    render: (args) => (
        <Accordion {...args} className="w-[400px]">
            <AccordionItem value="item-1">
                <AccordionTrigger>Is it accessible?</AccordionTrigger>
                <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger>Is it styled?</AccordionTrigger>
                <AccordionContent>
                    Yes. It comes with default styles that matches the other
                    components&apos; aesthetic.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
                <AccordionTrigger>Is it animated?</AccordionTrigger>
                <AccordionContent>
                    Yes. It&apos;s animated by default, but you can disable it if you
                    prefer.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
};

export const Multiple: Story = {
    args: {
        type: 'multiple',
    },
    render: (args) => (
        <Accordion {...args} className="w-[400px]">
            <AccordionItem value="item-1">
                <AccordionTrigger>Section 1</AccordionTrigger>
                <AccordionContent>
                    Content for section 1. You can open multiple sections at once.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
                <AccordionTrigger>Section 2</AccordionTrigger>
                <AccordionContent>
                    Content for section 2.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
};

export const Accessibility: Story = {
    args: {
        type: 'single',
    },
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Use Enter or Space to toggle sections. Arrow keys to navigate between triggers.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses <code>aria-expanded</code> and <code>aria-controls</code> to associate triggers with content.
                </li>
                <li>
                    <strong>Focus Management:</strong> Focus remains on the trigger when toggling.
                </li>
            </ul>
        </div>
    ),
};
