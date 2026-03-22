import Link from "next/link";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/courses", label: "Course Manager" },
  { href: "/admin/students", label: "Student Manager" },
];

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-[#120724] text-white">
      <div className="grid min-h-screen lg:grid-cols-[270px_1fr]">
        <aside className="border-b border-white/10 bg-[#1E0A3C] p-6 lg:border-b-0 lg:border-r">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFD60A] text-base font-black tracking-[0.2em] text-[#1E0A3C]">
              K2
            </span>
            <div>
              <p className="font-heading text-lg uppercase tracking-[0.18em]">Admin</p>
              <p className="text-xs text-white/60">Control center</p>
            </div>
          </Link>
          <nav className="mt-10 space-y-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="block rounded-[22px] border border-white/8 px-4 py-3 text-sm font-medium text-white/75 transition hover:bg-white/8 hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 bg-[linear-gradient(180deg,#120724_0%,#251047_100%)] p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

