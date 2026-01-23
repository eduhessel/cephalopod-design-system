"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/data-display/avatar";
import { AvatarGroup, AvatarGroupCompact } from "@/components/data-display/avatar-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function AvatarPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Avatar</h1>
                <p className="text-muted-foreground">
                    An image element with a fallback for representing the user.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Variants</h2>
                <div className="flex flex-wrap gap-8 items-center">
                    <div className="space-y-2 text-center">
                        <Avatar>
                            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <p className="text-xs text-muted-foreground">Image</p>
                    </div>
                    <div className="space-y-2 text-center">
                        <Avatar>
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <p className="text-xs text-muted-foreground">Fallback</p>
                    </div>
                    <div className="space-y-2 text-center">
                        <Avatar className="rounded-md">
                            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <p className="text-xs text-muted-foreground">Square</p>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Groups</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Standard Group</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AvatarGroup>
                                <Avatar><AvatarImage src="https://github.com/shadcn.png" /></Avatar>
                                <Avatar><AvatarImage src="https://github.com/leerob.png" /></Avatar>
                                <Avatar><AvatarImage src="https://github.com/evilrabbit.png" /></Avatar>
                                <Avatar><AvatarImage src="https://github.com/rauchg.png" /></Avatar>
                                <Avatar><AvatarImage src="https://github.com/vercel.png" /></Avatar>
                            </AvatarGroup>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Compact Group</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AvatarGroupCompact>
                                <Avatar><AvatarImage src="https://github.com/shadcn.png" /></Avatar>
                                <Avatar><AvatarImage src="https://github.com/leerob.png" /></Avatar>
                                <Avatar><AvatarImage src="https://github.com/evilrabbit.png" /></Avatar>
                                <Avatar><AvatarImage src="https://github.com/rauchg.png" /></Avatar>
                            </AvatarGroupCompact>
                        </CardContent>
                    </Card>
                </div>
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { Avatar, AvatarFallback, AvatarImage } from "@/components/data-display/avatar"
import { AvatarGroup } from "@/components/data-display/avatar-group"

// Single Avatar
<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>

// Avatar Group
<AvatarGroup max={3}>
  <Avatar><AvatarImage src="..." /></Avatar>
  <Avatar><AvatarImage src="..." /></Avatar>
  <Avatar><AvatarImage src="..." /></Avatar>
  <Avatar><AvatarImage src="..." /></Avatar>
</AvatarGroup>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
