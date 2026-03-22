import { students } from "@/lib/mock-data";

export default function AdminStudentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#FFD60A]">Admin students</p>
        <h1 className="mt-3 text-5xl leading-none">Track learner activity</h1>
      </div>

      <section className="overflow-hidden rounded-[34px] border border-white/10 bg-white/8 backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left">
            <thead className="bg-white/6 text-xs uppercase tracking-[0.2em] text-white/55">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Enrolled courses</th>
                <th className="px-6 py-4">Progress</th>
                <th className="px-6 py-4">Last active</th>
                <th className="px-6 py-4">Enrollment date</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-t border-white/10">
                  <td className="px-6 py-5">
                    <p className="font-medium text-white">{student.name}</p>
                    <p className="mt-1 text-sm text-white/58">{student.email}</p>
                  </td>
                  <td className="px-6 py-5 text-sm text-white/72">{student.enrolledCourses.join(", ")}</td>
                  <td className="px-6 py-5">
                    <div className="w-32 rounded-full bg-white/10">
                      <div className="h-2 rounded-full bg-[#FFD60A]" style={{ width: `${student.progress}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-white/72">{student.progress}%</p>
                  </td>
                  <td className="px-6 py-5 text-sm text-white/72">{student.lastActive}</td>
                  <td className="px-6 py-5 text-sm text-white/72">{student.enrollmentDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

