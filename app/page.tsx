import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          {/* Header */}
          <header className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xl">
                N
              </div>
              <span className="text-2xl font-bold text-white">NUTS</span>
            </div>
            <Link href="/onboarding">
              <Button variant="glass" size="sm">
                Launch Builder
              </Button>
            </Link>
          </header>

          {/* Hero Content */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm text-gray-300">AI-Powered Website Builder</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
              Build Premium Websites
              <br />
              in Seconds
            </h1>

            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Transform your ideas into stunning, production-ready websites with AI.
              Just describe what you want, and watch it come to life.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Link href="/onboarding">
                <Button variant="gradient" size="lg">
                  Start Building Free
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Button>
              </Link>
              <Button variant="ghost" size="lg" className="text-white">
                View Examples
              </Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-24">
            <div className="card-glass p-6 text-white">
              <div className="w-12 h-12 rounded-lg bg-primary-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-400">
                Generate complete websites in seconds with our AI-powered engine
              </p>
            </div>

            <div className="card-glass p-6 text-white">
              <div className="w-12 h-12 rounded-lg bg-accent-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Premium Design</h3>
              <p className="text-gray-400">
                Every generated site looks premium, not basic. Guaranteed.
              </p>
            </div>

            <div className="card-glass p-6 text-white">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Smart Editing</h3>
              <p className="text-gray-400">
                Refine with natural language. No code, no complexity.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-gray-400 text-sm">
              © 2024 NUTS. Built with Next.js and AI.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Documentation
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
