import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/lms/site-shell";
import { StarRow } from "@/components/lms/icons";
import { getCourseBySlug } from "@/lib/mock-data";

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <SiteShell darkHero>
      <main>
        {/* Dark hero */}
        <section className="bg-[#1E0A3C] pb-12 pt-10 text-white sm:pb-16 sm:pt-14">
          <div className="page-shell">
            <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FFD60A]">{course.category}</p>
                <div className="space-y-3 sm:space-y-4">
                  <h1 className="max-w-3xl text-4xl leading-none sm:text-5xl md:text-6xl">{course.title}</h1>
                  <p className="max-w-2xl text-base leading-8 text-white/74 sm:text-lg">{course.subtitle}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/78 sm:gap-5">
                  <span>{course.instructor.name}</span>
                  <span>{course.students.toLocaleString()} enrolled</span>
                  <span>{course.duration}</span>
                  <span>{course.lessonsCount} lessons</span>
                </div>
                <div className="flex items-center gap-3">
                  <StarRow rating={course.rating} />
                  <span className="font-medium">{course.rating}</span>
                  <span className="text-white/64">({course.reviews} reviews)</span>
                </div>
              </div>

              {/* CTA sidebar — appears below hero text on mobile, right column on desktop */}
              <aside className="rounded-[28px] border border-white/10 bg-card p-5 text-card-foreground shadow-lg sm:rounded-[32px] sm:p-6 lg:sticky lg:top-24 lg:h-fit">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary dark:text-[#a78bfa]">Enroll CTA</p>
                <p className="mt-4 text-4xl font-semibold sm:text-5xl">${course.price}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">Includes downloadable templates, lesson notes, and progress tracking UI.</p>
                <div className="mt-5 space-y-3 sm:mt-6">
                  <Button className="w-full rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">Enroll now</Button>
                  <Link href={`/lesson/${course.slug}`}>
                    <Button variant="outline" className="w-full rounded-full border-border text-foreground hover:bg-muted">
                      Preview lesson player
                    </Button>
                  </Link>
                </div>
                <div className="mt-5 rounded-[20px] bg-muted p-4 text-sm text-muted-foreground sm:mt-6">
                  Sticky purchase sidebar is ready for Stripe checkout UI or a hosted payment step later.
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Body content */}
        <section className="page-shell grid gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-10">
          <div className="space-y-8 sm:space-y-10">
            {/* What you'll learn */}
            <div className="rounded-[28px] border border-border bg-card p-5 sm:rounded-[32px] sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary dark:text-[#a78bfa]">What you&apos;ll learn</p>
              <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4">
                {course.outcomes.map((outcome) => (
                  <div key={outcome} className="flex gap-3 rounded-[20px] bg-muted p-4 sm:rounded-[24px]">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFD60A] text-[#1E0A3C]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <p className="text-sm leading-7 text-muted-foreground">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="rounded-[28px] border border-border bg-card p-5 sm:rounded-[32px] sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary dark:text-[#a78bfa]">Curriculum</p>
              <Accordion type="single" collapsible className="mt-4 rounded-[20px] bg-muted sm:mt-5 sm:rounded-[24px]">
                {course.curriculum.map((section) => (
                  <AccordionItem key={section.id} value={section.id} className="border-border/50">
                    <AccordionTrigger className="px-4 py-4 text-sm font-semibold text-foreground hover:no-underline sm:px-5 sm:text-base">
                      <div className="flex w-full items-center justify-between gap-4 pr-4">
                        <span>{section.title}</span>
                        <span className="text-sm font-normal text-muted-foreground">{section.lessons.length} lessons</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-2 px-4 pb-4 pt-0 sm:space-y-3 sm:px-5 sm:pb-5">
                      {section.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center justify-between rounded-[16px] bg-card px-3 py-3 text-sm sm:rounded-[20px] sm:px-4">
                          <span className="text-foreground">{lesson.title}</span>
                          <span className="shrink-0 text-muted-foreground">{lesson.duration}</span>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <div className="space-y-5 sm:space-y-6">
            {/* Instructor bio */}
            <div className="rounded-[28px] border border-border bg-card p-5 sm:rounded-[32px] sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary dark:text-[#a78bfa]">Instructor</p>
              <div className="mt-4 flex items-center gap-4">
                {course.instructor.avatarUrl && (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-border sm:h-16 sm:w-16">
                    <Image
                      src={course.instructor.avatarUrl}
                      alt={course.instructor.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-semibold text-foreground sm:text-2xl">{course.instructor.name}</h2>
                  <p className="text-sm font-medium text-muted-foreground">{course.instructor.role}, {course.instructor.company}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{course.instructor.bio}</p>
            </div>

            <div className="rounded-[28px] bg-[#120724] p-5 text-white sm:rounded-[32px] sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#FFD60A]">Why this layout works</p>
              <p className="mt-4 text-sm leading-7 text-white/74">
                The detail page keeps commercial context on the right while the curriculum and learning outcomes stay readable on the left. That keeps the page feeling like both a product page and an education page.
              </p>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
