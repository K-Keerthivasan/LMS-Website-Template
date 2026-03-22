import { DashboardChart } from "@/components/lms/dashboard-chart";
import { dashboardMetrics, topCourses } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const metricCards = [
    { label: "Total students", value: dashboardMetrics.students.toLocaleString(), hint: "Across active enrollments" },
    { label: "Revenue this month", value: `$${dashboardMetrics.revenueMonth.toLocaleString()}`, hint: "Across six sample courses" },
    { label: "Completion rate", value: `${dashboardMetrics.completionRate}%`, hint: "Healthy engagement across the catalog" },
    { label: "Active instructors", value: String(dashboardMetrics.activeInstructors), hint: "Visible in the faculty roster" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#FFD60A]">Admin dashboard</p>
        <h1 className="mt-3 text-5xl leading-none">Platform performance at a glance</h1>
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card) => (
          <article key={card.label} className="rounded-[30px] border border-white/10 bg-white/8 p-6 backdrop-blur-md">
            <p className="text-sm text-white/64">{card.label}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{card.value}</p>
            <p className="mt-2 text-sm text-white/55">{card.hint}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[34px] bg-white p-6 text-[#1E0A3C]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6B5B96]">Revenue trend</p>
          <h2 className="mt-2 text-2xl font-semibold">Monthly growth</h2>
          <div className="mt-6">
            <DashboardChart />
          </div>
        </div>

        <div className="rounded-[34px] border border-white/10 bg-white/8 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFD60A]">Top performing courses</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left">
              <thead className="text-xs uppercase tracking-[0.2em] text-white/55">
                <tr>
                  <th className="pb-4">Course</th>
                  <th className="pb-4">Students</th>
                  <th className="pb-4">Revenue</th>
                  <th className="pb-4">Completion</th>
                </tr>
              </thead>
              <tbody>
                {topCourses.map((course) => (
                  <tr key={course.title} className="border-t border-white/10">
                    <td className="py-4 pr-4 font-medium text-white">{course.title}</td>
                    <td className="py-4 pr-4 text-white/68">{course.students.toLocaleString()}</td>
                    <td className="py-4 pr-4 text-white/68">${course.revenue.toLocaleString()}</td>
                    <td className="py-4 text-white/68">{course.completionRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

