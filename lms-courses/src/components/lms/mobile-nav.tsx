"use client";

import Link from "next/link";
import { courses } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Catalog" },
  { href: `/courses/${courses[0].slug}`, label: "Course Detail" },
  { href: `/lesson/${courses[0].slug}`, label: "Lesson Player" },
  { href: "/admin", label: "Admin" },
];

export function MobileNav({ darkHero }: { darkHero?: boolean }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors md:hidden",
            darkHero
              ? "text-white/80 hover:bg-white/10 hover:text-white"
              : "text-foreground/70 hover:bg-muted hover:text-foreground",
          )}
          aria-label="Open navigation menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-72 flex-col p-0">
        <div className="flex flex-1 flex-col p-6">
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFD60A] text-sm font-black tracking-[0.2em] text-[#1E0A3C]">
              K2
            </span>
            <p className="font-heading text-base uppercase tracking-[0.18em] text-foreground">K2 Learn</p>
          </Link>

          <nav className="mt-8 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-3 text-base font-medium text-foreground/75 transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-3 pt-8">
            <Button variant="outline" className="w-full rounded-full border-border text-foreground">
              Sign In
            </Button>
            <Link href="/courses">
              <Button className="w-full rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">
                Start Learning
              </Button>
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
