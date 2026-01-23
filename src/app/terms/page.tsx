import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function TermsPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background selection:bg-primary/10 selection:text-primary">
            <Header />
            <main className="flex-1">
                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl">
                            <h1 className="text-4xl font-extrabold tracking-tight mb-8">Terms of Service</h1>
                            <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-muted-foreground">
                                <p className="text-lg">
                                    Welcome to Cephalopod Design System. By using our components and tools, you agree to the following terms.
                                </p>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">1. License</h2>
                                    <p>
                                        Cephalopod Design System is provided under a Source Available & Commercial License. You are permitted to use the software for internal development and to contribute to the project. However, you are not permitted to copy, modify, or distribute the software to create derivative works or competing products without a valid commercial license.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">2. Usage Restrictions</h2>
                                    <p>
                                        You may not use the Cephalopod Design System for any illegal or unauthorized purpose. You must not violate any laws in your jurisdiction.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">3. Disclaimer of Warranty</h2>
                                    <p>
                                        The software is provided "as is", without warranty of any kind, express or implied. In no event shall the authors be liable for any claim, damages, or other liability.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">4. Governing Law</h2>
                                    <p>
                                        These terms shall be governed by and construed in accordance with the laws of your jurisdiction, without regard to its conflict of law provisions.
                                    </p>
                                </section>

                                <p className="pt-8">
                                    Last updated: {new Date().toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
