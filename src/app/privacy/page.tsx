import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function PrivacyPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background selection:bg-primary/10 selection:text-primary">
            <Header />
            <main className="flex-1">
                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl">
                            <h1 className="text-4xl font-extrabold tracking-tight mb-8">Privacy Policy</h1>
                            <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-muted-foreground">
                                <p className="text-lg">
                                    At Cephalopod Design System, we take your privacy seriously. This policy explains how we collect, use, and protect your information.
                                </p>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">1. Information Collection</h2>
                                    <p>
                                        We do not collect any personal information unless you explicitly provide it to us. Our design system is a tool for developers, and we do not track individual usage of the components in your applications.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">2. Usage of Information</h2>
                                    <p>
                                        Any information provided to us is used solely for the purpose of improving the Cephalopod Design System and providing support to our users.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">3. Data Security</h2>
                                    <p>
                                        We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.
                                    </p>
                                </section>

                                <section className="space-y-4">
                                    <h2 className="text-2xl font-bold text-foreground">4. Changes to This Policy</h2>
                                    <p>
                                        We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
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
