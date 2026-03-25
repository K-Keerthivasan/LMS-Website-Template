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
        <aside className="border-b border-white/10 bg-[#1E0A3C] px-5 py-4 lg:border-b-0 lg:border-r lg:p-6">
          <div className="flex items-center justify-between lg:block">
            <Link href="/" className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFD60A] text-sm font-black tracking-[0.2em] text-[#1E0A3C] lg:h-11 lg:w-11 lg:text-base">
                K2
              </span>
              <div>
                <p className="font-heading text-base uppercase tracking-[0.18em] lg:text-lg">Admin</p>
                <p className="text-xs text-white/60">Control center</p>
              </div>
            </Link>
            <nav className="flex items-center gap-2 lg:mt-10 lg:block lg:space-y-3">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="block rounded-[18px] border border-white/8 px-3 py-2 text-xs font-medium text-white/75 transition hover:bg-white/8 hover:text-white lg:rounded-[22px] lg:px-4 lg:py-3 lg:text-sm">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
        <main className="min-w-0 bg-[linear-gradient(180deg,#120724_0%,#251047_100%)] p-5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

