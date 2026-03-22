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
    <article className="overflow-hidden rounded-[32px] border border-[#1E0A3C]/10 bg-white shadow-[0_24px_60px_rgba(30,10,60,0.08)]">
      <CourseArtwork label={course.thumbnailLabel} accent={course.accent} compact />
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B5B96]">{course.category}</p>
            <h3 className="mt-2 text-xl font-semibold text-[#1E0A3C]">{course.title}</h3>
          </div>
          <span className="rounded-full bg-[#F3ECFF] px-3 py-1 text-xs font-medium text-[#5E4B85]">{course.level}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-[#63587D]">{course.subtitle}</p>
        <div className="flex items-center justify-between text-sm text-[#5C5178]">
          <span>{course.instructor.name}</span>
          <span>{course.students.toLocaleString()} students</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StarRow rating={course.rating} />
            <span className="text-sm font-medium text-[#1E0A3C]">{course.rating}</span>
          </div>
          <span className="text-lg font-bold text-[#1E0A3C]">${course.price}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <Link href={`/courses/${course.slug}`} className="flex-1">
            <Button className="w-full rounded-full bg-[#FFD60A] text-[#1E0A3C] hover:bg-[#FFE45C]">View Course</Button>
          </Link>
          <Link href={`/lesson/${course.slug}`} className="flex-1">
            <Button variant="outline" className="w-full rounded-full border-[#1E0A3C]/10 bg-white text-[#1E0A3C] hover:bg-[#F6F1FF]">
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

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-white/10 bg-[#1E0A3C] p-5 shadow-[0_28px_80px_rgba(30,10,60,0.18)]">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search courses, skills, instructors..." className="h-11 rounded-2xl border-white/10 bg-white px-4 text-[#1E0A3C] placeholder:text-[#6D6482] xl:col-span-2" />
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 rounded-2xl bg-white px-4 text-sm text-[#1E0A3C] outline-none">
            <option>All</option>
            <option>Creative</option>
            <option>Growth</option>
            <option>Technology</option>
          </select>
          <select value={level} onChange={(event) => setLevel(event.target.value)} className="h-11 rounded-2xl bg-white px-4 text-sm text-[#1E0A3C] outline-none">
            <option>All</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <select value={price} onChange={(event) => setPrice(event.target.value)} className="h-11 rounded-2xl bg-white px-4 text-sm text-[#1E0A3C] outline-none">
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
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-11 rounded-2xl bg-white px-4 text-sm text-[#1E0A3C] outline-none">
              <option value="featured">Featured</option>
              <option value="popular">Most Popular</option>
              <option value="top-rated">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {filteredCourses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </div>
  );
}

