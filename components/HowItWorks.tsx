export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Connect Platforms",
      description:
        "Link your YouTube, Instagram, and TikTok accounts securely in one click.",
    },
    {
      num: "02",
      title: "Set AI Prompts",
      description:
        "Tell our AI what kind of content you want, or let it find trending topics in your niche.",
    },
    {
      num: "03",
      title: "Autopilot Mode",
      description:
        "Review generated videos or set it to auto-publish. Sit back and watch your audience grow.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
              Three steps to <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-fuchsia-400">
                content automation
              </span>
            </h2>
            <p className="text-lg text-zinc-400 mb-10">
              You don't need any editing skills or a camera. Our intuitive
              dashboard makes setting up your content machine as easy as
              answering a few questions.
            </p>

            <div className="space-y-10">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6 relative">
                  {/* Vertical Line for timeline effect */}
                  {idx !== steps.length - 1 && (
                    <div className="absolute left-6 top-14 bottom-[-40px] w-px bg-zinc-800" />
                  )}

                  <div className="w-12 h-12 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0 z-10 text-white font-bold font-mono">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-zinc-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-zinc-950 aspect-4/3 shadow-2xl">
              {/* Fake UI for visual interest */}
              <div className="absolute inset-0 p-6 flex flex-col gap-4">
                <div className="flex gap-4 items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 animate-pulse" />
                  <div className="h-4 w-32 bg-zinc-800 rounded animate-pulse" />
                </div>

                <div className="flex gap-4">
                  <div className="w-24 h-8 rounded-full bg-violet-600/20 border border-violet-500/50 text-violet-400 flex items-center justify-center text-xs font-medium">
                    Generating...
                  </div>
                  <div className="w-24 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 text-xs font-medium">
                    Scheduled
                  </div>
                </div>

                <div className="flex-1 bg-zinc-900/50 rounded-xl border border-white/5 mt-4 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-8px border-t-transparent border-l-12px border-l-white border-b-8px border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
