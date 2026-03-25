import Link from "next/link";
import { categories, courses, dashboardMetrics, featuredTestimonials } from "@/lib/mock-data";
import { CategoryIcon, StarRow } from "@/components/lms/icons";
import { CourseArtwork, SectionHeading, SiteShell } from "@/components/lms/site-shell";
import { Button } from "@/components/ui/button";

export default function Home() {
  const featuredCourses = courses.slice(0, 3);

  return (
    <SiteShell darkHero>
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#1E0A3C] pb-20 pt-14 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,214,10,0.18),transparent_25%),linear-gradient(180deg,#1E0A3C_0%,#120724_100%)]" />
          <div className="page-shell relative">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-8">
                <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#FFD60A]">
                  K2 Digital Media LMS Boilerplate
                </span>
                <div className="space-y-5">
                  <h1 className="max-w-3xl text-5xl leading-none sm:text-6xl md:text-7xl">Learn Without Limits</h1>
                  <p className="max-w-xl text-base leading-8 text-white/74 sm:text-lg">
                    A premium edu-tech template for modern course businesses. Bold visuals, commerce-ready layouts, and momentum-first learning flows.
                  </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link href="/courses">
                    <Button className="w-full rounded-full bg-[#FFD60A] px-6 text-[#1E0A3C] hover:bg-[#FFE45C] sm:w-auto">Explore Catalog</Button>
                  </Link>
                  <Link href="/admin">
                    <Button variant="secondary" className="w-full rounded-full border-white/12 bg-white/10 px-6 text-white hover:bg-white/18 sm:w-auto">
                      Open Admin Dashboard
                    </Button>
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 sm:rounded-[28px] sm:p-5">
                    <p className="text-2xl font-semibold text-white sm:text-3xl">50k+</p>
                    <p className="mt-2 text-xs text-white/64 sm:text-sm">Students actively learning.</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 sm:rounded-[28px] sm:p-5">
                    <p className="text-2xl font-semibold text-white sm:text-3xl">200+</p>
                    <p className="mt-2 text-xs text-white/64 sm:text-sm">Courses in the library.</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 sm:rounded-[28px] sm:p-5">
                    <p className="text-2xl font-semibold text-white sm:text-3xl">79.4%</p>
                    <p className="mt-2 text-xs text-white/64 sm:text-sm">Completion rate.</p>
                  </div>
                </div>
              </div>

              <div className="hidden rounded-[40px] border border-white/10 bg-white/8 p-5 shadow-[0_40px_100px_rgba(8,2,20,0.55)] backdrop-blur-xl lg:block">
                <CourseArtwork label="K2 Learn" accent="from-[#FFD60A] via-[#FFB800] to-[#1E0A3C]" />
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[28px] bg-white p-5 text-[#1E0A3C]">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6B5B96]">Student success</p>
                    <p className="mt-3 text-4xl font-semibold">{dashboardMetrics.students.toLocaleString()}</p>
                    <p className="mt-2 text-sm text-[#5F5479]">Learners across design, growth, and technology tracks.</p>
                  </div>
                  <div className="rounded-[28px] bg-[#FFD60A] p-5 text-[#1E0A3C]">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em]">This month</p>
                    <p className="mt-3 text-4xl font-semibold">${dashboardMetrics.revenueMonth.toLocaleString()}</p>
                    <p className="mt-2 text-sm">Course revenue with recurring enrollment momentum.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="page-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="Categories"
            title="Build skills across high-demand tracks"
            copy="Six sample category blocks give the homepage immediate structure while keeping the brand energetic and product-led."
          />
          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {categories.map((category) => (
              <article key={category.title} className="glass-panel p-5 sm:p-6">
                <CategoryIcon name={category.icon} />
                <h3 className="mt-4 text-xl font-semibold text-foreground sm:mt-5 sm:text-2xl">{category.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground sm:mt-3">{category.blurb}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Featured Courses */}
        <section className="page-shell pb-20 sm:pb-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured Courses"
              title="A storefront that feels worth paying for"
              copy="These sample cards are built to sell momentum, credibility, and transformation instead of looking like a tutorial listing."
            />
            <Link href="/courses" className="text-sm font-semibold text-foreground underline-offset-4 hover:underline">
              Browse all courses
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <article key={course.slug} className="overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_24px_60px_rgba(30,10,60,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.3)] sm:rounded-[32px]">
                <CourseArtwork label={course.thumbnailLabel} accent={course.accent} compact imageUrl={course.imageUrl} />
                <div className="space-y-4 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-[#a78bfa]">{course.category}</p>
                  <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{course.title}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">{course.subtitle}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{course.instructor.name}</span>
                    <span className="font-semibold text-foreground">${course.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StarRow rating={course.rating} />
                    <span className="text-sm font-medium text-foreground">{course.rating}</span>
                    <span className="text-sm text-muted-foreground">({course.reviews} reviews)</span>
                  </div>
                  <Link href={`/courses/${course.slug}`}>
                    <Button className="w-full rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">Open course detail</Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Instructor Spotlight */}
        <section className="bg-[#120724] py-20 text-white sm:py-24">
          <div className="page-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#FFD60A]">Instructor spotlight</p>
              <h2 className="text-4xl leading-none sm:text-5xl">Teach with clarity. Sell with conviction.</h2>
              <p className="max-w-xl text-base leading-8 text-white/72">
                Spotlight sections can mix personal credibility with commercial signals. This sample focuses on an instructor profile that feels expert, current, and high-value.
              </p>
            </div>
            <div className="grid gap-6 rounded-[32px] border border-white/10 bg-white/7 p-5 sm:rounded-[36px] sm:p-6 md:grid-cols-[0.75fr_1fr]">
              <div className="rounded-[28px] bg-[linear-gradient(180deg,#FFD60A_0%,#FFB800_100%)] p-6 text-[#1E0A3C]">
                <p className="text-xs font-semibold uppercase tracking-[0.24em]">Spotlight</p>
                <p className="mt-8 text-3xl font-semibold sm:mt-10 sm:text-4xl">Theo Winters</p>
                <p className="mt-3 text-sm font-medium">Frontend Architect, K2 Digital Media</p>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFD60A]">What learners get</p>
                <ul className="space-y-3 text-sm leading-7 text-white/75">
                  <li>Live project breakdowns with a sharp design-to-code workflow.</li>
                  <li>Practical systems for selling premium online education.</li>
                  <li>Course experiences that blend strong pedagogy with strong product design.</li>
                </ul>
                <Link href={`/courses/${courses[4].slug}`}>
                  <Button className="rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">View instructor course</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="page-shell py-20 sm:py-24">
          <SectionHeading
            eyebrow="Testimonials"
            title="Students feel the momentum"
            copy="Strong social proof matters more when the visual treatment already signals value."
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {featuredTestimonials.map((item) => (
              <article key={item.name} className="glass-panel p-5 sm:p-6">
                <p className="text-base leading-8 text-foreground sm:text-lg">&ldquo;{item.quote}&rdquo;</p>
                <div className="mt-5 sm:mt-6">
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
