import { projects } from '@/data/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectCarousel() {
  const flagshipProject = projects[0];
  const secondaryFeatured = projects.slice(1);

  return (
    <div className="space-y-8">
      {/* Flagship Build */}
      {flagshipProject && <ProjectCard project={flagshipProject} layout="flagship" />}

      {/* Featured 2-Column Editorial Cards */}
      {secondaryFeatured.length > 0 && (
        <div className="grid gap-7 lg:grid-cols-2">
          {secondaryFeatured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
