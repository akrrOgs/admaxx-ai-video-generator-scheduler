"use client";

import { Bot, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-white">
              AddMaxX
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                href="#features"
                className="text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">
                How it Works
              </Link>
              <Link
                href="#pricing"
                className="text-zinc-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Pricing
              </Link>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              Log in
            </Link>
            <Link
              href="/signup"
              className="text-sm font-medium bg-white text-black hover:bg-zinc-200 px-4 py-2 rounded-full transition-all">
              Get Started Free
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 focus:outline-none transition-colors">
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="#features"
              className="text-zinc-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-zinc-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              How it Works
            </Link>
            <Link
              href="#pricing"
              className="text-zinc-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Pricing
            </Link>
            <Link
              href="/login"
              className="text-zinc-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Log in
            </Link>
            <Link
              href="/signup"
              className="text-white bg-linear-to-r from-violet-600 to-fuchsia-600 block px-3 py-2 rounded-md text-base font-medium mt-4 text-center">
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
