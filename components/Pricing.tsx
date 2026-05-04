import { Check } from "lucide-react";
import Link from "next/link";

export default function Pricing() {
  const tiers = [
    {
      name: "Basic",
      price: "$29",
      description: "Perfect for beginners starting their content journey.",
      features: [
        "30 AI Generated Shorts / month",
        "Auto-scheduling for 1 Platform",
        "Standard AI Voiceovers",
        "720p Video Export",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      price: "$79",
      description: "For serious creators who want to scale fast.",
      features: [
        "150 AI Generated Shorts / month",
        "Auto-scheduling for all Platforms",
        "Premium Ultra-Realistic Voices",
        "1080p Video Export",
        "Custom Branding / No Watermark",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Max",
      price: "$199",
      description: "For agencies and high-volume content machines.",
      features: [
        "Unlimited AI Generated Shorts",
        "Unlimited Auto-scheduling",
        "API Access & Webhooks",
        "4K Video Export",
        "Priority 24/7 Support",
        "Multiple Team Members",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-zinc-400">
            Choose the plan that fits your growth. All plans include access to
            our core AI generation engine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-3xl p-8 ${
                tier.popular
                  ? "bg-linear-to-b from-zinc-900 to-zinc-900 border-2 border-violet-500 shadow-2xl shadow-violet-500/20 transform md:-translate-y-4"
                  : "bg-zinc-900/50 border border-white/10"
              }`}>
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-violet-500 text-white text-xs font-bold uppercase tracking-widest rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm text-zinc-400 h-10">{tier.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold text-white">
                  {tier.price}
                </span>
                <span className="text-zinc-400">/mo</span>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-fuchsia-500 shrink-0" />
                    <span className="text-zinc-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/signup"
                className={`block w-full py-4 rounded-full text-center font-semibold transition-all ${
                  tier.popular
                    ? "bg-white text-black hover:bg-zinc-200 hover:scale-105 active:scale-95"
                    : "bg-zinc-800 text-white hover:bg-zinc-700"
                }`}>
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
