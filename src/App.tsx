import {
  ArrowRight,
  BadgeCheck,
  Fingerprint,
  LayoutGrid,
  MonitorSmartphone,
  Sparkles,
  Layers3,
  ShieldCheck,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const highlights = [
  {
    icon: LayoutGrid,
    title: 'React first frontend',
    description:
      'A clean Vite React TypeScript base ready for feature work, routing, and future API integration.',
  },
  {
    icon: ShieldCheck,
    title: 'Tailwind v4 + shadcn-ready',
    description:
      'Tailwind is wired through the Vite plugin, with shadcn aliases and tokens configured from the start.',
  },
  {
    icon: Fingerprint,
    title: 'Shared font system',
    description:
      'The Saira Semi Condensed family is loaded locally so the frontend matches the backend branding.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Icon library included',
    description:
      'lucide-react is installed and used in the starter layout so icon work can begin immediately.',
  },
];

function App() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-background/80 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_28%)]" />

        <div className="relative grid gap-12 px-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-12">
          <div className="flex flex-col justify-center gap-6">
            <Badge variant="secondary" className="w-fit gap-2 rounded-full px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4" />
              Adarsh ID Cards Web
            </Badge>

            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                React frontend scaffolded for the new separated project.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                This app is set up with Vite, Tailwind CSS v4, shadcn-compatible structure, lucide
                icons, and the Saira Semi Condensed font family from the current codebase.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button className="rounded-full px-6">
                Start building
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-full px-6">
                View frontend stack
              </Button>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
              <Badge variant="outline">Vite React TS</Badge>
              <Badge variant="outline">Tailwind v4</Badge>
              <Badge variant="outline">shadcn-ready</Badge>
              <Badge variant="outline">lucide-react</Badge>
            </div>
          </div>

          <div className="grid gap-4 self-center">
            <Card className="border-primary/15 bg-card/90">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Layers3 className="h-5 w-5 text-primary" />
                  Frontend foundation
                </CardTitle>
                <CardDescription>
                  Clean structure, modern tooling, and reusable primitives for the UI layer.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {highlights.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-border/70 bg-background/80 p-4"
                      >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h2 className="text-base font-semibold text-foreground">{item.title}</h2>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <BadgeCheck className="h-5 w-5 text-emerald-500" />
                  Ready for the next step
                </CardTitle>
                <CardDescription>
                  The backend can be added separately after this frontend is confirmed and wired to
                  its API base.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
