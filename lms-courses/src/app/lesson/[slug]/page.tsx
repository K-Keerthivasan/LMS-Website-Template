import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lms/lesson-player";
import { SiteShell } from "@/components/lms/site-shell";
import { getCourseBySlug } from "@/lib/mock-data";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <SiteShell darkHero>
      <main className="page-shell py-14">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FFD60A]">Lesson player</p>
          <h1 className="mt-3 text-5xl leading-none text-white">{course.title}</h1>
          <p className="mt-4 text-base leading-8 text-white/70">
            A learning surface with mock video playback, lesson navigation, notes, discussion, and visible progress tracking.
          </p>
        </div>
        <LessonPlayer course={course} />
      </main>
    </SiteShell>
  );
}

