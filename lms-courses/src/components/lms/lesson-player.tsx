"use client";

import { useState } from "react";
import Link from "next/link";
import ReactPlayer from "react-player";
import { Course } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function LessonPlayer({ course }: { course: Course }) {
  const lessons = course.curriculum.flatMap((section) => section.lessons);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const currentLesson = lessons[currentLessonIndex];
  const progress = Math.round(((currentLessonIndex + 1) / lessons.length) * 100);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.55fr_0.85fr]">
      <div className="space-y-6">
        <div className="overflow-hidden rounded-[36px] border border-white/10 bg-[#120724] p-4 shadow-[0_30px_80px_rgba(11,2,26,0.55)]">
          <div className="overflow-hidden rounded-[28px] bg-black">
            <div className="aspect-video">
              <ReactPlayer src="https://samplelib.com/lib/preview/mp4/sample-5s.mp4" controls width="100%" height="100%" light={false} style={{ backgroundColor: "#09040f" }} />
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD60A]">{course.title}</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{currentLesson.title}</h2>
            </div>
            <div className="min-w-[220px]">
              <div className="mb-2 flex items-center justify-between text-sm text-white/70">
                <span>Course progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="bg-white/10 [&_[data-slot=progress-indicator]]:bg-[#FFD60A]" />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-[#1E0A3C]/10 bg-white p-6">
          <Tabs defaultValue="notes" className="gap-6">
            <TabsList className="rounded-full bg-[#F6F1FF] p-1">
              <TabsTrigger value="notes" className="rounded-full data-active:bg-[#1E0A3C] data-active:text-white">Notes</TabsTrigger>
              <TabsTrigger value="discussion" className="rounded-full data-active:bg-[#1E0A3C] data-active:text-white">Discussion</TabsTrigger>
            </TabsList>
            <TabsContent value="notes" className="space-y-4 text-sm leading-7 text-[#5E5378]">
              <p>Use this panel for takeaways, action items, or downloadable lesson notes. The boilerplate is set up for a richer editor later.</p>
              <div className="rounded-[24px] bg-[#F6F1FF] p-5">
                <p className="font-semibold text-[#1E0A3C]">Lesson summary</p>
                <p className="mt-2">This lesson focuses on building momentum quickly, making intentional creative choices, and translating strategy into visible progress.</p>
              </div>
            </TabsContent>
            <TabsContent value="discussion" className="space-y-4 text-sm leading-7 text-[#5E5378]">
              <div className="rounded-[24px] border border-[#1E0A3C]/8 p-5">
                <p className="font-semibold text-[#1E0A3C]">Community thread</p>
                <p className="mt-2">What would you automate or redesign first after this lesson? Use this slot for threaded discussion components later.</p>
              </div>
              <div className="rounded-[24px] bg-[#FDF7D1] p-5 text-[#5A4710]">Instructor office hours open every Thursday at 2:00 PM EST.</div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-[32px] border border-[#1E0A3C]/10 bg-white p-5">
          <Button variant="outline" className="rounded-full border-[#1E0A3C]/10 bg-white text-[#1E0A3C] hover:bg-[#F6F1FF]" onClick={() => setCurrentLessonIndex((value) => Math.max(0, value - 1))} disabled={currentLessonIndex === 0}>
            Previous lesson
          </Button>
          <Link href={`/courses/${course.slug}`} className="text-sm font-semibold text-[#5E4B85] underline-offset-4 hover:underline">
            Back to course overview
          </Link>
          <Button className="rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]" onClick={() => setCurrentLessonIndex((value) => Math.min(lessons.length - 1, value + 1))} disabled={currentLessonIndex === lessons.length - 1}>
            Next lesson
          </Button>
        </div>
      </div>

      <aside className="rounded-[32px] border border-white/10 bg-[#1E0A3C] p-5 text-white shadow-[0_28px_80px_rgba(30,10,60,0.24)]">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD60A]">Lesson sidebar</p>
            <h3 className="mt-2 text-xl font-semibold">Curriculum</h3>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{lessons.length} lessons</span>
        </div>
        <div className="space-y-3">
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              onClick={() => setCurrentLessonIndex(index)}
              className={cn(
                "flex w-full items-start gap-3 rounded-[24px] border px-4 py-4 text-left transition",
                index === currentLessonIndex ? "border-[#FFD60A] bg-white/10" : "border-white/10 bg-white/5 hover:bg-white/10",
              )}
            >
              <span className={cn("mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border text-xs font-bold", lesson.complete ? "border-[#FFD60A] bg-[#FFD60A] text-[#1E0A3C]" : "border-white/20 text-white/70")}>
                {lesson.complete ? "?" : index + 1}
              </span>
              <span>
                <span className="block text-sm font-medium text-white">{lesson.title}</span>
                <span className="mt-1 block text-xs text-white/60">{lesson.duration}</span>
              </span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

