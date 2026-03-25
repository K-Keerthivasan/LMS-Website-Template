"use client";

import Link from "next/link";
import { useState } from "react";
import { Course, courses } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CourseArtwork } from "@/components/lms/site-shell";
import { StarRow } from "@/components/lms/icons";

function CourseCard({ course }: { course: Course }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_24px_60px_rgba(30,10,60,0.08)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.3)] sm:rounded-[32px]">
      <CourseArtwork label={course.thumbnailLabel} accent={course.accent} compact imageUrl={course.imageUrl} />
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-[#a78bfa]">{course.category}</p>
            <h3 className="mt-2 text-xl font-semibold text-foreground">{course.title}</h3>
          </div>
          <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">{course.level}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">{course.subtitle}</p>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{course.instructor.name}</span>
          <span>{course.students.toLocaleString()} students</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StarRow rating={course.rating} />
            <span className="text-sm font-medium text-foreground">{course.rating}</span>
          </div>
          <span className="text-lg font-bold text-foreground">${course.price}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Link href={`/courses/${course.slug}`} className="flex-1">
            <Button className="w-full rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">View Course</Button>
          </Link>
          <Link href={`/lesson/${course.slug}`} className="flex-1">
            <Button variant="outline" className="w-full rounded-full border-border text-foreground hover:bg-muted">
              Preview Lesson
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CourseCatalogClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [price, setPrice] = useState("All");
  const [sort, setSort] = useState("featured");

  const filteredCourses = courses
    .filter((course) => course.title.toLowerCase().includes(search.toLowerCase()) || course.subtitle.toLowerCase().includes(search.toLowerCase()))
    .filter((course) => (category === "All" ? true : course.category === category))
    .filter((course) => (level === "All" ? true : course.level === level))
    .filter((course) => {
      if (price === "All") return true;
      if (price === "Under 140") return course.price < 140;
      if (price === "140 to 160") return course.price >= 140 && course.price <= 160;
      return course.price > 160;
    })
    .sort((left, right) => {
      if (sort === "price-low") return left.price - right.price;
      if (sort === "price-high") return right.price - left.price;
      if (sort === "popular") return right.students - left.students;
      if (sort === "top-rated") return right.rating - left.rating;
      return right.revenue - left.revenue;
    });

  const selectClass = "h-11 rounded-2xl bg-white px-4 text-sm text-[#1E0A3C] outline-none dark:bg-white/10 dark:text-white dark:border dark:border-white/10";

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="rounded-[28px] border border-white/10 bg-[#1E0A3C] p-4 shadow-[0_28px_80px_rgba(30,10,60,0.18)] sm:rounded-[32px] sm:p-5">
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-5">
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses, skills, instructors..."
            className="h-11 rounded-2xl border-white/10 bg-white px-4 text-[#1E0A3C] placeholder:text-[#6D6482] dark:bg-white/10 dark:text-white dark:placeholder:text-white/50 xl:col-span-2"
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)} className={selectClass}>
            <option>All</option>
            <option>Creative</option>
            <option>Growth</option>
            <option>Technology</option>
          </select>
          <select value={level} onChange={(event) => setLevel(event.target.value)} className={selectClass}>
            <option>All</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <select value={price} onChange={(event) => setPrice(event.target.value)} className={selectClass}>
            <option>All</option>
            <option>Under 140</option>
            <option>140 to 160</option>
            <option>Over 160</option>
          </select>
        </div>
        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/68">{filteredCourses.length} courses matching your filters</p>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-white/70">Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className={selectClass}>
              <option value="featured">Featured</option>
              <option value="popular">Most Popular</option>
              <option value="top-rated">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {filteredCourses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </div>
  );
}
