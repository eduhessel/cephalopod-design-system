import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './textarea';
import { Label } from './label';

const meta = {
    title: 'Design System / Forms / Textarea',
    component: Textarea,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        controls: { expanded: true },
        docs: {
            description: {
                component: 'A multi-line text input component for longer form content. Supports auto-resizing and various states.',
            },
        },
    },
    argTypes: {
        placeholder: {
            control: 'text',
            description: 'Placeholder text',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the textarea is disabled',
        },
        rows: {
            control: 'number',
            description: 'Number of visible text lines',
        },
    },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

// 2. Primary Story (Default Usage)
export const Primary: Story = {
    args: {
        placeholder: 'Enter your message...',
        rows: 4,
    },
};

// 3. Sizes Showcase
export const Sizes: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-96">
            <div>
                <Label>Small (3 rows)</Label>
                <Textarea placeholder="Small textarea" rows={3} />
            </div>
            <div>
                <Label>Default (4 rows)</Label>
                <Textarea placeholder="Default textarea" rows={4} />
            </div>
            <div>
                <Label>Large (8 rows)</Label>
                <Textarea placeholder="Large textarea" rows={8} />
            </div>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 4. States Showcase
export const States: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-96">
            <div>
                <Label>Default</Label>
                <Textarea placeholder="Default state" rows={3} />
            </div>
            <div>
                <Label>Disabled</Label>
                <Textarea placeholder="Disabled state" disabled rows={3} />
            </div>
            <div>
                <Label>With Value</Label>
                <Textarea defaultValue="This is some pre-filled content in the textarea." rows={3} />
            </div>
            <div>
                <Label>Focus (click to see)</Label>
                <Textarea placeholder="Click to focus" rows={3} />
            </div>
            <div>
                <Label className="text-destructive">Error State</Label>
                <Textarea
                    placeholder="Error state"
                    className="border-destructive focus-visible:ring-destructive"
                    rows={3}
                />
                <p className="text-sm text-destructive mt-1">This field is required</p>
            </div>
        </div>
    ),
    parameters: {
        controls: { disable: true },
    },
};

// 5. Playground (Interactive Controls)
export const Playground: Story = {
    args: {
        placeholder: 'Type your message here...',
        rows: 4,
        disabled: false,
    },
};

// 6. Accessibility
export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Keyboard Navigation:</strong> Standard tab navigation. Supports multi-line editing with Enter key.
                </li>
                <li>
                    <strong>ARIA:</strong> Uses native HTML <code>textarea</code> element.
                </li>
                <li>
                    <strong>Labels:</strong> Always pair with a <code>Label</code> component using htmlFor/id association.
                </li>
                <li>
                    <strong>Resize:</strong> Allows vertical resizing by default for user control.
                </li>
                <li>
                    <strong>Error States:</strong> Use aria-invalid and aria-describedby for error messages.
                </li>
            </ul>
        </div>
    ),
};

// 7. Usage Examples
export const UsageExamples: Story = {
    render: () => (
        <div className="space-y-8 w-96">
            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Feedback Form</h4>
                <div className="space-y-2">
                    <Label htmlFor="feedback">Your Feedback</Label>
                    <Textarea
                        id="feedback"
                        placeholder="Tell us what you think..."
                        rows={4}
                    />
                    <p className="text-sm text-muted-foreground">
                        Maximum 500 characters
                    </p>
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Comment Section</h4>
                <div className="space-y-2">
                    <Label htmlFor="comment">Add a comment</Label>
                    <Textarea
                        id="comment"
                        placeholder="Share your thoughts..."
                        rows={3}
                    />
                </div>
            </div>

            <div className="p-6 border rounded-lg space-y-4">
                <h4 className="font-medium">Bio Editor</h4>
                <div className="space-y-2">
                    <Label htmlFor="bio">Biography</Label>
                    <Textarea
                        id="bio"
                        placeholder="Write a short bio about yourself..."
                        rows={6}
                        defaultValue="I'm a software developer passionate about creating beautiful user interfaces."
                    />
                </div>
            </div>
        </div>
    ),
};

// Character Counter Example
export const WithCharacterCount: Story = {
    render: () => {
        const CharacterCountTextarea = () => {
            const [value, setValue] = React.useState('');
            const maxLength = 200;

            return (
                <div className="w-96 space-y-2">
                    <Label htmlFor="char-count">Message</Label>
                    <Textarea
                        id="char-count"
                        placeholder="Type your message..."
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        maxLength={maxLength}
                        rows={4}
                    />
                    <p className="text-sm text-muted-foreground text-right">
                        {value.length} / {maxLength}
                    </p>
                </div>
            );
        };

        return <CharacterCountTextarea />;
    },
    parameters: {
        docs: {
            description: {
                story: 'Example of a textarea with character count and maximum length.',
            },
        },
    },
};
