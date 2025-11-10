interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
}

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-40 object-cover rounded"
      />
      <h3 className="text-xl font-semibold mt-2">{project.title}</h3>
      <p className="text-gray-600">{project.description}</p>
    </div>
  );
};

export default ProjectCard;
