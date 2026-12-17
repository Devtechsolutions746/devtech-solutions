import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { featuredProjects, projects } from '../data/projects';

export default function FeaturedWork() {
  const [lead, ...rest] = featuredProjects;
  const extra = projects.filter((p) => !p.featured).slice(0, 3);

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Selected work"
            title="Products and integrations,"
            highlight="built with purpose"
            description="Every case study below states what was broken, what we did about it and what changed afterwards."
            className="md:max-w-2xl"
          />
          <Reveal>
            <Link to="/work" className="btn-ghost shrink-0">
              View all case studies <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 space-y-6">
          <Reveal>
            <ProjectCard project={lead} featured />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {extra.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
