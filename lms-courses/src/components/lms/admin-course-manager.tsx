"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { courses } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const courseSchema = z.object({
  title: z.string().min(3),
  category: z.enum(["Creative", "Growth", "Technology"]),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  price: z.string().min(1),
  instructor: z.string().min(2),
});

type CourseFormValues = z.infer<typeof courseSchema>;

export function AdminCourseManager() {
  const [items, setItems] = useState(courses);
  const [selectedSlug, setSelectedSlug] = useState(courses[0].slug);
  const current = items.find((course) => course.slug === selectedSlug) ?? items[0];

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: current.title,
      category: current.category,
      level: current.level,
      price: String(current.price),
      instructor: current.instructor.name,
    },
  });

  useEffect(() => {
    form.reset({
      title: current.title,
      category: current.category,
      level: current.level,
      price: String(current.price),
      instructor: current.instructor.name,
    });
  }, [current, form]);

  const onSubmit = form.handleSubmit((values) => {
    setItems((existing) =>
      existing.map((course) =>
        course.slug === selectedSlug
          ? {
              ...course,
              title: values.title,
              category: values.category,
              level: values.level,
              price: Number(values.price),
              instructor: { ...course.instructor, name: values.instructor },
            }
          : course,
      ),
    );
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="overflow-hidden rounded-[32px] border border-[#1E0A3C]/10 bg-white">
        <div className="border-b border-[#1E0A3C]/8 px-6 py-5">
          <h2 className="text-xl font-semibold text-[#1E0A3C]">Course manager</h2>
          <p className="mt-1 text-sm text-[#5F5479]">Monitor enrollments, completion, and revenue across the sample catalog.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px]">
            <thead className="bg-[#F7F2FF] text-left text-xs uppercase tracking-[0.2em] text-[#6D6482]">
              <tr>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Enrollments</th>
                <th className="px-6 py-4">Completion</th>
                <th className="px-6 py-4">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {items.map((course) => (
                <tr key={course.slug} className={cn("cursor-pointer border-t border-[#1E0A3C]/8 transition hover:bg-[#FBF9FF]", selectedSlug === course.slug && "bg-[#FBF4C8]/40")} onClick={() => setSelectedSlug(course.slug)}>
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#1E0A3C]">{course.title}</p>
                    <p className="text-sm text-[#5F5479]">{course.category}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#1E0A3C]">{course.students.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-[#1E0A3C]">{course.completionRate}%</td>
                  <td className="px-6 py-4 text-sm font-semibold text-[#1E0A3C]">${course.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-[#1E0A3C] p-6 text-white shadow-[0_28px_70px_rgba(30,10,60,0.18)]">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD60A]">Add / edit course</p>
          <h3 className="mt-2 text-2xl font-semibold">Course form</h3>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-2 block text-sm text-white/70">Title</label>
            <Input {...form.register("title")} className="h-11 rounded-2xl border-white/10 bg-white px-4 text-[#1E0A3C]" />
            {form.formState.errors.title ? <p className="mt-2 text-xs text-[#FFD60A]">Title must be at least 3 characters.</p> : null}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-white/70">Category</label>
              <select {...form.register("category")} className="h-11 w-full rounded-2xl bg-white px-4 text-sm text-[#1E0A3C] outline-none">
                <option value="Creative">Creative</option>
                <option value="Growth">Growth</option>
                <option value="Technology">Technology</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-white/70">Level</label>
              <select {...form.register("level")} className="h-11 w-full rounded-2xl bg-white px-4 text-sm text-[#1E0A3C] outline-none">
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-white/70">Price</label>
              <Input type="number" {...form.register("price")} className="h-11 rounded-2xl border-white/10 bg-white px-4 text-[#1E0A3C]" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-white/70">Instructor</label>
              <Input {...form.register("instructor")} className="h-11 rounded-2xl border-white/10 bg-white px-4 text-[#1E0A3C]" />
            </div>
          </div>
          <div className="rounded-[24px] bg-white/5 p-4 text-sm text-white/70">
            This form is wired for UI state only. Connect it to your data layer later without changing the page structure.
          </div>
          <Button type="submit" className="w-full rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">
            Save sample changes
          </Button>
        </form>
      </div>
    </div>
  );
}

