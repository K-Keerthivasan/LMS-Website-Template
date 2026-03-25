import { CourseCatalogClient } from "@/components/lms/course-catalog-client";
import { SectionHeading, SiteShell } from "@/components/lms/site-shell";

export default function CoursesPage() {
  return (
    <SiteShell>
      <main className="page-shell py-10 sm:py-16">
        <section className="mb-10 rounded-[32px] bg-[#1E0A3C] px-5 py-8 text-white shadow-[0_32px_90px_rgba(30,10,60,0.18)] sm:mb-12 sm:rounded-[40px] sm:px-6 sm:py-10 lg:px-10">
          <SectionHeading
            eyebrow="Course Catalog"
            title="Browse a premium learning storefront"
            copy="Search, filter, and sort through the sample course catalog. The layout is designed for quick scanning without losing brand personality."
          />
        </section>
        <CourseCatalogClient />
      </main>
    </SiteShell>
  );
}

