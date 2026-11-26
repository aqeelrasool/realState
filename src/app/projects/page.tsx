import { ProjectCard } from "@/components/ProjectCard";
import { fetchProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const { items: projects } = await fetchProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-20 sm:px-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Signature Projects
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Explore new developments and flagship projects currently selling.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center text-sm text-slate-500">
          No projects added yet. Add your first project from the Dashboard.
        </div>
      ) : (
        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
