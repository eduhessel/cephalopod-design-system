import Link from "next/link"
import { Layers } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t py-12 bg-muted/20">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="size-6 bg-primary rounded flex items-center justify-center">
                            <Layers className="size-4 text-primary-foreground" />
                        </div>
                        <span className="font-bold tracking-tight">Cephalopod</span>
                    </Link>
                </div>
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Cephalopod Design System. All rights reserved.
                </p>
                <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
                    <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
                    <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
                </div>
            </div>
        </footer>
    )
}
