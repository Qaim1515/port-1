import ProjectCard from "@/components/ProjectCaed";

const Projects = () => {
  const projects = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `Project ${i + 1}`,
    description: "A modern web app built with Next.js, TypeScript & Tailwind CSS.",
    image: "/project.jpg",
  }));

  return (
    <section>
      <h2 className="text-2xl font-bold text-center mb-6">My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
