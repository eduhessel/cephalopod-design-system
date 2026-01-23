"use client"

import { DataTable } from "@/components/data-display/data-table";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/data-display/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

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
];

const columns: ColumnDef<Payment>[] = [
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

export default function DataTablePage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Data Table</h1>
                <p className="text-muted-foreground">
                    A powerful, flexible table component for displaying large datasets.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Example</h2>
                <DataTable columns={columns} data={data} searchKey="email" />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { DataTable } from "@/components/data-display/data-table"
import { ColumnDef } from "@tanstack/react-table"

const columns: ColumnDef<Payment>[] = [
  { accessorKey: "status", header: "Status" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "amount", header: "Amount" },
]

<DataTable columns={columns} data={data} searchKey="email" />`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
