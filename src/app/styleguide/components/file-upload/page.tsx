"use client"

import { FileUpload } from "@/components/forms/file-upload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/data-display/card";

export default function FileUploadPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">File Upload</h1>
                <p className="text-muted-foreground">
                    A component for uploading files with drag and drop support.
                </p>
            </div>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Single File</h2>
                <FileUpload onFilesChange={(files) => console.log(files)} />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Multiple Files</h2>
                <FileUpload multiple onFilesChange={(files) => console.log(files)} />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Images Only</h2>
                <FileUpload accept="image/*" onFilesChange={(files) => console.log(files)} />
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Usage</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Code Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="p-4 bg-muted rounded-md overflow-x-auto">
                            <code>{`import { FileUpload } from "@/components/forms/file-upload"

<FileUpload 
  multiple 
  accept="image/*" 
  onFilesChange={(files) => console.log(files)} 
/>`}</code>
                        </pre>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
