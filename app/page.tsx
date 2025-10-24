import Link from 'next/link';
import { CreditCard, TrendingUp, Bell, Shield, Download, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'SubTrack - Modern Subscription Management',
  description: 'Track all your subscriptions in one place. Monitor spending, get renewal reminders, and take control of your recurring expenses.',
  openGraph: {
    title: 'SubTrack - Modern Subscription Management',
    description: 'Track all your subscriptions in one place. Monitor spending, get renewal reminders, and take control of your recurring expenses.',
    type: 'website',
  },
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
          <div className="flex items-center space-x-2">
            <CreditCard className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">SubTrack</span>
          </div>
          <Link href="/login">
            <Button>Sign In</Button>
          </Link>
        </div>
      </nav>

      <section className="container mx-auto px-4 py-20 md:py-32 max-w-7xl">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Take Control of Your
            <span className="block text-primary mt-2">Subscription Spending</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Track all your monthly and annual subscriptions in one place.
            Get insights, reminders, and never miss a renewal again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto">
                Try Demo
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={<TrendingUp className="h-8 w-8 text-primary" />}
            title="Smart Analytics"
            description="Visualize your spending patterns with interactive charts and projections."
          />
          <FeatureCard
            icon={<Bell className="h-8 w-8 text-primary" />}
            title="Renewal Reminders"
            description="Never miss a payment. Get notified before subscriptions renew."
          />
          <FeatureCard
            icon={<BarChart3 className="h-8 w-8 text-primary" />}
            title="Cost Projections"
            description="See your yearly cost and explore what-if scenarios to save money."
          />
          <FeatureCard
            icon={<Shield className="h-8 w-8 text-primary" />}
            title="Privacy First"
            description="Your data stays on your device with local-first storage."
          />
          <FeatureCard
            icon={<Download className="h-8 w-8 text-primary" />}
            title="Export & Backup"
            description="Export your data anytime in CSV or JSON format."
          />
          <FeatureCard
            icon={<CreditCard className="h-8 w-8 text-primary" />}
            title="Multi-Currency"
            description="Track subscriptions in multiple currencies with ease."
          />
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <FAQItem
            question="Is SubTrack free to use?"
            answer="Yes! SubTrack is a free demo application showcasing modern web development practices."
          />
          <FAQItem
            question="Where is my data stored?"
            answer="All data is stored locally in your browser using IndexedDB. Your information never leaves your device."
          />
          <FAQItem
            question="Can I use SubTrack offline?"
            answer="Yes! SubTrack works offline as a Progressive Web App. You can view and manage your subscriptions without an internet connection."
          />
          <FAQItem
            question="How do I get started?"
            answer="Click the 'Try Demo' button and use the demo credentials to explore all features with pre-loaded sample data."
          />
        </div>
      </section>

      <footer className="border-t mt-20">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5 text-primary" />
              <span className="font-semibold">SubTrack</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card rounded-2xl p-6 border shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-card rounded-xl p-6 border">
      <h3 className="font-semibold text-lg mb-2">{question}</h3>
      <p className="text-muted-foreground">{answer}</p>
    </div>
  );
}
