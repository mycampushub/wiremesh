import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { PROJECTS, getProject, nextProject } from "@/lib/projects";

type Props = PageProps<"/portfolio/[slug]">;
type DetailProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not Found" };
  return {
    title: project.title,
    description: `${project.title} — ${project.scope}. ${project.place}, ${project.year}. By Wiremesh.`,
  };
}

function DetailSkeleton() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ink">
      <p className="eyebrow eyebrow--dark">Wiremesh</p>
    </div>
  );
}

async function Detail({ params }: DetailProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} next={nextProject(slug)} />;
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Detail params={params} />
    </Suspense>
  );
}
