import { BoxIcon, Mail, VideoIcon, Video } from "lucide-react";

export default function PlatformBanner() {
  const platforms = [
    { name: "YouTube Shorts", icon: VideoIcon, color: "text-red-500" },
    { name: "Instagram Reels", icon: BoxIcon, color: "text-pink-500" },
    { name: "TikTok", icon: Video, color: "text-cyan-400" },
    { name: "Email Campaigns", icon: Mail, color: "text-blue-400" },
  ];

  return (
    <div className="py-10 border-y border-white/5 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-zinc-500 mb-6 uppercase tracking-wider">
          Supported Platforms
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <div
                key={platform.name}
                className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group cursor-default">
                <Icon
                  className={`w-8 h-8 ${platform.color} opacity-70 group-hover:opacity-100 transition-opacity`}
                />
                <span className="text-lg font-semibold tracking-tight">
                  {platform.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
