import { Bot, CalendarClock, Share2, Sparkles, Wand2, Zap } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "AI Script & Video Generation",
      description: "Just type a prompt or topic. Our AI engine generates a compelling script and matches it with high-quality stock footage and engaging voiceovers.",
      icon: Wand2,
    },
    {
      title: "Auto-Scheduling Engine",
      description: "Set your posting frequency and let AddMaxX handle the rest. We automatically queue and publish your videos at peak engagement times.",
      icon: CalendarClock,
    },
    {
      title: "Multi-Platform Distribution",
      description: "Create once, publish everywhere. We optimize the format and aspect ratio automatically for YouTube Shorts, Reels, TikTok, and Email.",
      icon: Share2,
    },
    {
      title: "Smart Content Curation",
      description: "Our AI analyzes trending topics in your niche and suggests video ideas that are statistically likely to go viral.",
      icon: Sparkles,
    },
    {
      title: "Automated Voiceovers",
      description: "Choose from dozens of ultra-realistic, human-sounding AI voices in multiple languages and accents.",
      icon: Bot,
    },
    {
      title: "Lightning Fast Rendering",
      description: "Our cloud rendering engine generates your 60-second shorts in less than 2 minutes. No heavy local processing required.",
      icon: Zap,
    },
  ];

  return (
    <section id="features" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Everything you need to <br className="hidden md:block" /> scale your content
          </h2>
          <p className="text-lg text-zinc-400">
            Stop spending hours recording and editing. AddMaxX gives you a complete AI-powered studio to generate viral shorts in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-violet-500/10"
              >
                <div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-fuchsia-600">
                  <Icon className="w-6 h-6 text-zinc-300 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
