import Image from "next/image";
import Link from "next/link";
import { courses } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/lms/theme-toggle";
import { MobileNav } from "@/components/lms/mobile-nav";
import { cn } from "@/lib/utils";

export function SiteShell({
  children,
  darkHero = false,
}: {
  children: React.ReactNode;
  darkHero?: boolean;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-border/50 backdrop-blur-xl",
          darkHero
            ? "bg-[#1E0A3C]/85 text-white dark:bg-[#0a0415]/90"
            : "bg-white/90 dark:bg-card/80",
        )}
      >
        <div className="page-shell flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFD60A] text-base font-black tracking-[0.2em] text-[#1E0A3C]">
              K2
            </span>
            <div>
              <p className="font-heading text-lg uppercase tracking-[0.18em]">K2 Learn</p>
              <p
                className={cn(
                  "text-xs",
                  darkHero ? "text-white/65" : "text-muted-foreground",
                )}
              >
                Online Course Platform
              </p>
            </div>
          </Link>

          <nav
            className={cn(
              "hidden items-center gap-6 text-sm font-medium md:flex",
              darkHero ? "text-white/85" : "text-foreground/70",
            )}
          >
            <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
            <Link href="/courses" className="transition-colors hover:text-foreground">Catalog</Link>
            <Link href={`/courses/${courses[0].slug}`} className="transition-colors hover:text-foreground">Course Detail</Link>
            <Link href={`/lesson/${courses[0].slug}`} className="transition-colors hover:text-foreground">Lesson Player</Link>
            <Link href="/admin" className="transition-colors hover:text-foreground">Admin</Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant={darkHero ? "secondary" : "outline"}
              className={cn(
                "hidden rounded-full px-5 md:inline-flex",
                darkHero && "border-white/12 bg-white/10 text-white hover:bg-white/18",
                !darkHero && "border-border bg-background text-foreground hover:bg-muted",
              )}
            >
              Sign In
            </Button>
            <Link href="/courses" className="hidden md:inline-flex">
              <Button className="rounded-full bg-[#FFD60A] px-5 text-[#1E0A3C] hover:bg-[#FFE45C]">
                Start Learning
              </Button>
            </Link>
            <MobileNav darkHero={darkHero} />
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  copy: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("space-y-3", align === "center" && "mx-auto max-w-2xl text-center")}>
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary dark:text-[#a78bfa]">{eyebrow}</p>
      <h2 className="font-heading text-4xl leading-none text-foreground md:text-5xl">{title}</h2>
      <p className="max-w-2xl text-base leading-7 text-muted-foreground">{copy}</p>
    </div>
  );
}

export function CourseArtwork({
  label,
  accent,
  compact = false,
  imageUrl,
}: {
  label: string;
  accent: string;
  compact?: boolean;
  imageUrl?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-white/15 bg-[#1E0A3C]",
        compact ? "h-44" : "h-56",
      )}
    >
      {imageUrl ? (
        <>
          <Image
            src={imageUrl}
            alt={label}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A3C]/75 via-[#1E0A3C]/10 to-transparent" />
        </>
      ) : (
        <>
          <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", accent)} />
          <div className="absolute -right-8 top-6 h-28 w-28 rounded-full bg-white/25 blur-2xl" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="grid grid-cols-3 gap-2 opacity-85">
              <div className="h-2 rounded-full bg-white/70" />
              <div className="h-2 rounded-full bg-white/45" />
              <div className="h-2 rounded-full bg-white/25" />
              <div className="col-span-2 h-16 rounded-[20px] bg-[#1E0A3C]/40" />
              <div className="h-16 rounded-[20px] bg-white/25" />
            </div>
          </div>
        </>
      )}
      <div className="absolute bottom-4 left-4">
        <span className="inline-flex rounded-full bg-[#1E0A3C]/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#FFD60A]">
          {label}
        </span>
      </div>
    </div>
  );
}
