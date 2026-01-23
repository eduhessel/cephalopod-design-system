import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './progress';
import { ProgressCircle } from './progress-circle';

const meta = {
    title: 'Design System / Data Display / Progress',
    component: Progress,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar or circle.',
            },
        },
    },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

const ProgressDemo = ({ type = 'bar' }: { type?: 'bar' | 'circle' }) => {
    const [progress, setProgress] = React.useState(13);

    React.useEffect(() => {
        const timer = setTimeout(() => setProgress(type === 'bar' ? 66 : 80), 500);
        return () => clearTimeout(timer);
    }, [type]);

    if (type === 'circle') {
        return (
            <div className="flex gap-8 items-center">
                <ProgressCircle value={progress} size={40} />
                <ProgressCircle value={progress} size={60} strokeWidth={6} />
                <ProgressCircle value={progress} size={80} strokeWidth={8} />
            </div>
        );
    }

    return <Progress value={progress} className="w-[60%]" />;
};

export const Bar: Story = {
    render: () => <ProgressDemo type="bar" />,
};

export const Circle: Story = {
    render: () => <ProgressDemo type="circle" />,
};

export const Accessibility: Story = {
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>ARIA:</strong> Uses <code>role="progressbar"</code> and <code>aria-valuenow</code>.
                </li>
                <li>
                    <strong>Labels:</strong> Should be associated with a label describing the task.
                </li>
            </ul>
        </div>
    ),
};

