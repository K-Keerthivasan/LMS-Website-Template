import { AdminCourseManager } from "@/components/lms/admin-course-manager";

export default function AdminCoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#FFD60A]">Admin courses</p>
        <h1 className="mt-3 text-5xl leading-none">Manage the learning catalog</h1>
      </div>
      <AdminCourseManager />
    </div>
  );
}

