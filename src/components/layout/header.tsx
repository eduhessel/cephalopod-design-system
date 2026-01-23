import Link from "next/link"
import { Layers } from "lucide-react"

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                            <Layers className="size-5 text-primary-foreground" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">Cephalopod</span>
                    </Link>
                </div>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="/styleguide" className="hover:text-foreground transition-colors">Components</Link>
                    <Link
                        href="https://69737d0a5738a9672dbab58f-evqvxuganx.chromatic.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground transition-colors"
                    >
                        Documentation
                    </Link>
                </nav>
            </div>
        </header>
    )
}
