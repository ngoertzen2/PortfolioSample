type ProjectProps = {
  title: string;
  description: string;
  skills: string[];
};

const ProjectCard = ({ title, description, skills }: ProjectProps) => {

  return (
    <div className="bg-white p-6 rounded-xl shadow-md transform transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-3">
        {description}
      </p>
      <p className="text-sm text-blue-500">
        {skills.join(", ")}
      </p>
    </div>
  );
  
}

export default ProjectCard