import * as React from "react"
import type { Meta, StoryObj } from '@storybook/react';
import { Stepper } from './stepper';
import { Button } from '../actions/button';

const meta = {
    title: 'Design System / Data Display / Stepper',
    component: Stepper,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component for displaying progress through a multi-step process.',
            },
        },
    },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps = [
    { title: 'Personal Info', description: 'Name and email' },
    { title: 'Account', description: 'Username and password' },
    { title: 'Review', description: 'Verify your details' },
];

const StepperDemo = ({ variant = 'horizontal', initialStep = 1, showControls = true }: { variant?: 'horizontal' | 'vertical' | 'dot', initialStep?: number, showControls?: boolean }) => {
    const [currentStep, setCurrentStep] = React.useState(initialStep);
    return (
        <div className={variant === 'vertical' ? 'space-y-8' : 'space-y-8 w-[600px] flex flex-col items-center'}>
            <Stepper steps={steps} currentStep={currentStep} variant={variant} />
            {showControls && (
                <div className="flex gap-2 justify-center">
                    <Button
                        variant="outline"
                        onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                        disabled={currentStep === 0}
                    >
                        {variant === 'dot' ? 'Prev' : 'Previous'}
                    </Button>
                    <Button
                        onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                        disabled={currentStep === steps.length - 1}
                    >
                        {variant === 'dot' ? 'Next' : 'Next'}
                    </Button>
                </div>
            )}
        </div>
    );
};

export const Horizontal: Story = {
    args: {
        steps: steps,
        currentStep: 1,
        variant: 'horizontal',
    },
    render: (args) => <StepperDemo variant="horizontal" initialStep={args.currentStep} />,
};

export const Vertical: Story = {
    args: {
        steps: steps,
        currentStep: 1,
        variant: 'vertical',
    },
    render: (args) => <StepperDemo variant="vertical" initialStep={args.currentStep} showControls={false} />,
};

export const Dots: Story = {
    args: {
        steps: steps,
        currentStep: 1,
        variant: 'dot',
    },
    render: (args) => <StepperDemo variant="dot" initialStep={args.currentStep} />,
};

