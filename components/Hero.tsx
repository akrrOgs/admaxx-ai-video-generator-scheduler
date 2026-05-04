import { ArrowRight, Play, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-fuchsia-400" />
          <span className="text-sm font-medium text-zinc-300">AddMaxX AI Engine 2.0 is live</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8">
          Automate Your <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">
            Viral Shorts Creation
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed">
          Generate, edit, and schedule AI-powered short videos for YouTube Shorts, Instagram Reels, TikTok, and Email automatically. Grow your audience on autopilot.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="flex items-center gap-2 w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95"
          >
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="flex items-center gap-2 w-full sm:w-auto px-8 py-4 bg-white/5 text-white border border-white/10 rounded-full font-semibold hover:bg-white/10 transition-all backdrop-blur-sm">
            <Play className="w-5 h-5 fill-white" />
            Watch Demo
          </button>
        </div>

        {/* Dashboard Mockup Placeholder */}
        <div className="mt-20 relative mx-auto max-w-5xl">
          <div className="relative rounded-2xl bg-zinc-900/50 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden aspect-video">
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
            {/* Minimalist UI Mockup Details */}
            <div className="absolute top-0 left-0 w-full h-12 border-b border-white/10 flex items-center px-4 gap-2 bg-black/40">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="absolute top-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 w-full px-8">
              <div className="w-full max-w-2xl h-8 bg-white/5 rounded flex items-center px-4">
                <div className="w-4 h-4 rounded-full bg-fuchsia-500/50 mr-3 animate-pulse" />
                <div className="h-2 w-32 bg-white/20 rounded" />
              </div>
              <div className="flex gap-4 w-full max-w-2xl">
                <div className="flex-1 h-32 bg-white/5 rounded-lg border border-white/5" />
                <div className="flex-1 h-32 bg-white/5 rounded-lg border border-white/5" />
                <div className="flex-1 h-32 bg-white/5 rounded-lg border border-white/5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
