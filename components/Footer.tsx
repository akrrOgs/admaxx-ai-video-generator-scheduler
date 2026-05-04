import { Bot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-linear-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                AddMaxX
              </span>
            </div>
            <p className="text-sm text-zinc-500 mb-6">
              The complete AI automated content studio for modern creators and
              brands.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-zinc-500 hover:text-white transition-colors">
                <Image
                  src="/assets/tiktok.png"
                  alt="TikTok"
                  width={24}
                  height={24}
                  className="w-5 h-5"
                />
              </a>
              <a
                href="#"
                className="text-zinc-500 hover:text-white transition-colors">
                <Image
                  src="/assets/twitter.png"
                  alt="Twitter"
                  width={24}
                  height={24}
                  className="w-5 h-5"
                />
              </a>
              <a
                href="#"
                className="text-zinc-500 hover:text-white transition-colors">
                <Image
                  src="/assets/youtube.png"
                  alt="youtube"
                  width={24}
                  height={24}
                  className="w-5 h-5"
                />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#features"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#pricing"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Integrations
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            &copy; {new Date().getFullYear()} AddMaxX Inc. All rights reserved.
          </p>
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs text-zinc-600">
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
