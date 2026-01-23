import Link from "next/link"
import { Button } from "@/components/actions/button"
import { Badge } from "@/components/data-display/badge"
import { Card, CardContent } from "@/components/data-display/card"
import {
  ArrowRight,
  Layers,
  Zap,
  Shield,
  Layout,
  Code2,
  Github,
  CheckCircle2,
  Copy
} from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/10 selection:text-primary">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_50%,rgba(var(--primary-rgb),0.08)_0%,transparent_100%)]" />
          <div className="container mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1 rounded-full border-primary/20 bg-primary/5 text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
              v1.0.0 is now live
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-foreground to-foreground/70 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Design & Development <br className="hidden md:block" />
              <span className="text-primary">perfectly aligned.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
              A premium, high-performance Design System built with Tailwind CSS v4 and Radix UI.
              Rapidly build unique designs with our adaptable component library.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
              <Button size="lg" className="h-12 px-8 text-base group" asChild>
                <Link href="/styleguide">
                  Explore Components
                  <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8 text-base" asChild>
                <Link href="https://github.com/eduhessel/cephalopod-design-system" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 size-4" />
                  Star on GitHub
                </Link>
              </Button>
            </div>

            {/* Hero Image/Mockup Placeholder */}
            <div className="mt-20 relative max-w-5xl mx-auto animate-in fade-in zoom-in duration-1000 delay-500">
              <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent z-10" />
              <div className="rounded-2xl border bg-card/50 backdrop-blur-sm shadow-2xl overflow-hidden aspect-video flex items-center justify-center p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full h-full overflow-hidden">
                  {/* Component Preview 1: Button & Badge */}
                  <Card className="bg-background/50 border-primary/10">
                    <CardContent className="p-6 flex flex-col gap-4 items-center justify-center h-full">
                      <div className="flex gap-2">
                        <Badge>New</Badge>
                        <Badge variant="secondary">Premium</Badge>
                        <Badge variant="outline">v1.0</Badge>
                      </div>
                      <div className="flex flex-col gap-2 w-full">
                        <Button className="w-full">Primary Action</Button>
                        <Button variant="outline" className="w-full">Secondary Action</Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Component Preview 2: User Profile Card */}
                  <Card className="bg-background/50 border-primary/10 hidden md:flex">
                    <CardContent className="p-6 flex flex-col gap-4 items-center justify-center h-full w-full">
                      <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl border-2 border-primary/20">
                        CD
                      </div>
                      <div className="text-center">
                        <div className="font-bold">Cephalopod Design</div>
                        <div className="text-sm text-muted-foreground">@cephalopod_ui</div>
                      </div>
                      <Button size="sm" variant="secondary" className="w-full">Follow</Button>
                    </CardContent>
                  </Card>

                  {/* Component Preview 3: Progress & Stats */}
                  <Card className="bg-background/50 border-primary/10 hidden lg:flex">
                    <CardContent className="p-6 flex flex-col gap-6 justify-center h-full w-full">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm font-medium">
                          <span>Project Progress</span>
                          <span>75%</span>
                        </div>
                        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary w-3/4 rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                          <div className="text-xs text-muted-foreground">Tasks</div>
                          <div className="text-lg font-bold">24/32</div>
                        </div>
                        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                          <div className="text-xs text-muted-foreground">Team</div>
                          <div className="text-lg font-bold">12</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Installation Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Quick Installation</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Get up and running in seconds. Cephalopod is designed to be easy to integrate
                  into any React project with minimal configuration.
                </p>
                <ul className="space-y-4">
                  {[
                    "Built with Tailwind CSS v4",
                    "Fully accessible (WAI-ARIA)",
                    "Type-safe components",
                    "Light & Dark mode support"
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="size-5 text-primary" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full -z-10" />
                <Card className="border-primary/20 bg-background/50 backdrop-blur-sm overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/50">
                    <div className="flex gap-1.5">
                      <div className="size-3 rounded-full bg-red-500/20 border border-red-500/40" />
                      <div className="size-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                      <div className="size-3 rounded-full bg-green-500/20 border border-green-500/40" />
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">bash</span>
                  </div>
                  <CardContent className="p-6 font-mono text-sm leading-relaxed">
                    <div className="flex items-center justify-between group">
                      <span className="text-primary">npm install cephalopod-design-system</span>
                      <Button variant="ghost" size="icon" className="size-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Copy className="size-4" />
                      </Button>
                    </div>
                    <div className="mt-4 text-muted-foreground">
                      # or with yarn <br />
                      <span className="text-primary">yarn add cephalopod-design-system</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive set of components and utilities to build modern,
              high-quality web applications.
            </p>
          </div>
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Fast Performance",
                description: "Optimized for speed with minimal bundle size and efficient rendering.",
                icon: Zap
              },
              {
                title: "Modern Design",
                description: "Clean, professional aesthetic that works for any project.",
                icon: Layout
              },
              {
                title: "Highly Adaptable",
                description: "Easily customize colors, spacing, and styles to match your brand.",
                icon: Code2
              }
            ].map((feature) => (
              <Card key={feature.title} className="group hover:border-primary/50 transition-colors">
                <CardContent className="p-8">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="size-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to build?</h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
              Join thousands of developers building beautiful interfaces with Cephalopod.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" className="h-12 px-8 text-base" asChild>
                <Link href="/styleguide">Get Started Now</Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8 text-base bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10" asChild>
                <Link href="https://69737d0a5738a9672dbab58f-evqvxuganx.chromatic.com/" target="_blank" rel="noopener noreferrer">
                  View Documentation
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
