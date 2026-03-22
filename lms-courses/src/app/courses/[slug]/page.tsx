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
        <section className="bg-[#1E0A3C] pb-16 pt-14 text-white">
          <div className="page-shell grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FFD60A]">{course.category}</p>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-5xl leading-none md:text-6xl">{course.title}</h1>
                <p className="max-w-2xl text-lg leading-8 text-white/74">{course.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-sm text-white/78">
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

            <aside className="glass-panel sticky top-24 h-fit border-white/10 bg-white p-6 text-[#1E0A3C]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6B5B96]">Enroll CTA</p>
              <p className="mt-4 text-5xl font-semibold">${course.price}</p>
              <p className="mt-2 text-sm leading-7 text-[#5D5278]">Includes downloadable templates, lesson notes, and progress tracking UI.</p>
              <div className="mt-6 space-y-3">
                <Button className="w-full rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">Enroll now</Button>
                <Link href={`/lesson/${course.slug}`}>
                  <Button variant="outline" className="w-full rounded-full border-[#1E0A3C]/10 bg-white text-[#1E0A3C] hover:bg-[#F6F1FF]">
                    Preview lesson player
                  </Button>
                </Link>
              </div>
              <div className="mt-6 rounded-[24px] bg-[#F7F2FF] p-4 text-sm text-[#5F5479]">
                Sticky purchase sidebar is ready for Stripe checkout UI or a hosted payment step later.
              </div>
            </aside>
          </div>
        </section>

        <section className="page-shell grid gap-10 py-16 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-10">
            <div className="rounded-[32px] border border-[#1E0A3C]/10 bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#6B5B96]">What you&apos;ll learn</p>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <div key={outcome} className="flex gap-3 rounded-[24px] bg-[#FBF8FF] p-4">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FFD60A] text-sm font-bold text-[#1E0A3C]">?</span>
                    <p className="text-sm leading-7 text-[#5E5378]">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-[#1E0A3C]/10 bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#6B5B96]">Curriculum</p>
              <Accordion type="single" collapsible className="mt-5 rounded-[24px] border-[#1E0A3C]/8 bg-[#FBF9FF]">
                {course.curriculum.map((section) => (
                  <AccordionItem key={section.id} value={section.id} className="border-[#1E0A3C]/8">
                    <AccordionTrigger className="px-5 py-4 text-base font-semibold text-[#1E0A3C] hover:no-underline">
                      <div className="flex w-full items-center justify-between gap-4 pr-4">
                        <span>{section.title}</span>
                        <span className="text-sm text-[#6D6482]">{section.lessons.length} lessons</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 px-5 pb-5 pt-0">
                      {section.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center justify-between rounded-[20px] bg-white px-4 py-3 text-sm">
                          <span className="text-[#1E0A3C]">{lesson.title}</span>
                          <span className="text-[#6D6482]">{lesson.duration}</span>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-[#1E0A3C]/10 bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#6B5B96]">Instructor bio</p>
              <h2 className="mt-4 text-3xl font-semibold text-[#1E0A3C]">{course.instructor.name}</h2>
              <p className="mt-2 text-sm font-medium text-[#5E5378]">{course.instructor.role}, {course.instructor.company}</p>
              <p className="mt-4 text-sm leading-7 text-[#5E5378]">{course.instructor.bio}</p>
            </div>
            <div className="rounded-[32px] bg-[#120724] p-6 text-white">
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

