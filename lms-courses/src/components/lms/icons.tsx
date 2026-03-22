import { cn } from "@/lib/utils";

type IconProps = {
  className?: string;
};

function BaseIcon({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD60A] text-[#1E0A3C] shadow-[0_12px_24px_rgba(255,214,10,0.25)]",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        {children}
      </svg>
    </span>
  );
}

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "spark":
      return (
        <BaseIcon className={className}>
          <path d="M12 3 9.6 9.6 3 12l6.6 2.4L12 21l2.4-6.6L21 12l-6.6-2.4L12 3Z" />
        </BaseIcon>
      );
    case "bolt":
      return (
        <BaseIcon className={className}>
          <path d="M13 2 6 13h5l-1 9 7-11h-5l1-9Z" />
        </BaseIcon>
      );
    case "grid":
      return (
        <BaseIcon className={className}>
          <rect x="4" y="4" width="6" height="6" rx="1.5" />
          <rect x="14" y="4" width="6" height="6" rx="1.5" />
          <rect x="4" y="14" width="6" height="6" rx="1.5" />
          <rect x="14" y="14" width="6" height="6" rx="1.5" />
        </BaseIcon>
      );
    case "play":
      return (
        <BaseIcon className={className}>
          <path d="M8 6v12l10-6-10-6Z" />
        </BaseIcon>
      );
    case "rocket":
      return (
        <BaseIcon className={className}>
          <path d="M5 16c0-6 4-10 10-10 1 3 1 7-1 10-3 2-7 2-10 1Z" />
          <path d="M8 14 5 19l5-3" />
        </BaseIcon>
      );
    default:
      return (
        <BaseIcon className={className}>
          <path d="M8 8h8v8H8z" />
          <path d="M4 4h4M16 4h4M4 20h4M16 20h4" />
        </BaseIcon>
      );
  }
}

export function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-[#FFD60A]">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 24 24" fill={index < Math.round(rating) ? "currentColor" : "none"} className="h-4 w-4" stroke="currentColor">
          <path strokeWidth="1.5" d="m12 3 2.8 5.66 6.25.91-4.53 4.42 1.07 6.24L12 17.3l-5.59 2.93 1.07-6.24L2.95 9.57l6.25-.91L12 3Z" />
        </svg>
      ))}
    </div>
  );
}

