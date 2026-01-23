import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Badge } from './badge';
import * as React from 'react';

interface Payment {
    id: string;
    amount: number;
    status: "pending" | "processing" | "success" | "failed";
    email: string;
}

const data: Payment[] = [
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "489e1d42",
        amount: 125,
        status: "processing",
        email: "example@gmail.com",
    },
    {
        id: "567e1d42",
        amount: 250,
        status: "success",
        email: "test@yahoo.com",
    },
    {
        id: "123e1d42",
        amount: 50,
        status: "failed",
        email: "user@outlook.com",
    },
    {
        id: "999e1d42",
        amount: 300,
        status: "success",
        email: "admin@company.com",
    },
];

const columns: ColumnDef<Payment, any>[] = [
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue("status") as string;
            return (
                <Badge variant={status === "success" ? "default" : status === "failed" ? "destructive" : "secondary"}>
                    {status}
                </Badge>
            );
        },
    },
    {
        accessorKey: "email",
        header: "Email",
    },
    {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"));
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(amount);
            return <div className="font-medium">{formatted}</div>;
        },
    },
];

const meta = {
    title: 'Design System / Data Display / Data Table',
    component: DataTable,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A powerful, flexible table component for displaying large datasets.',
            },
        },
    },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        columns: columns as any,
        data: data,
        searchKey: "email",
    },
};

export const Accessibility: Story = {
    args: {
        columns: [],
        data: [],
    },
    render: () => (
        <div className="space-y-4 max-w-prose">
            <h3 className="text-lg font-semibold">Accessibility Features</h3>
            <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Semantic HTML:</strong> Uses <code>table</code>, <code>thead</code>, <code>tbody</code>, <code>tr</code>, <code>th</code>, and <code>td</code> elements.
                </li>
                <li>
                    <strong>Keyboard Navigation:</strong> Pagination buttons are accessible via keyboard.
                </li>
                <li>
                    <strong>Screen Readers:</strong> Table headers are correctly associated with data cells.
                </li>
            </ul>
        </div>
    ),
};
