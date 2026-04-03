import { IoPersonCircle } from "react-icons/io5";
import ProjectCard from "./Project";

export default function App() {
  const skillIcons = [
  { name: "React", group: 1 },
  { name: "JavaScript", group: 1 },
  { name: "TypeScript", group: 1 },
  { name: "HTML", group: 1 },
  { name: "CSS", group: 1 },
  { name: "Tailwind", group: 1 },
  { name: "Next.js", group: 1 },

  { name: "Node.js", group: 2 },
  { name: "Express", group: 2 },
  { name: "Python", group: 2 },
  { name: "Java", group: 2 },
  { name: "C#", group: 2 },

  { name: "MongoDB", group: 3 },
  { name: "PostgreSQL", group: 3 },
  { name: "MySQL", group: 3 },

  { name: "Git", group: 4 },
  { name: "GitHub", group: 4 },
  { name: "Docker", group: 4 },
  { name: "Vite", group: 4 },
];

const groupColors: Record<number, string> = {
  1: "bg-blue-100 text-blue-600",
  2: "bg-green-100 text-green-600",
  3: "bg-purple-100 text-purple-600",
  4: "bg-yellow-100 text-yellow-600",
  5: "bg-gray-200 text-gray-700",
};

  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen">
      
      {/* PROFILE (TOP) */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">
        
        {/* Profile Image */}
        <div className="w-28 h-28 mb-4">
          <IoPersonCircle className="size-25" />
        </div>

        <h1 className="text-3xl md:text-5xl font-bold mb-2">
          Nick Goertzen
        </h1>
        <p className="text-lg md:text-xl mb-4 max-w-md">
          Full Stack Developer
        </p>

        {/* Skills */}
        <div className="max-w-lg mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {skillIcons.map((skill) => (
              <span
                key={skill.name}
                className={`${groupColors[skill.group]} px-3 py-1 rounded-full text-sm`}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
        
        <a
          href="#projects"
          className="text-blue-500 hover:underline"
        >
          View My Work ↓
        </a>
      </section>

      <section id="projects" className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold mb-8 text-center">
          Projects
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <ProjectCard
            title="Task Tracker"
            description="A simple app to manage daily tasks with a clean UI."
            skills={["React", "Tailwind"]}
          />
          
          <ProjectCard
            title = "Portfolio Website"
            description = "A responsive personal website showcasing my work."
            skills = {["React", "Tailwind"]}
          /> 

          <ProjectCard
            title="Full Stack E-Commerce Platform"
            description="Worked with industry stakeholders to develop a full-stack e-commerce application with product browsing, cart functionality, custom orders, and backend integration for managing inventory and user interactions."
            skills={["React", "Tailwind", "TypeScript", "Node.js", "Express", "MongoDB"]}
          />

          <ProjectCard
            title="Real-Time Emotion Recognition System"
            description="Developed a Python-based application that analyzes facial expressions in real time to estimate emotional states using numerical analysis techniques and image processing."
            skills={["Python", "OpenCV", "NumPy", "Computer Vision"]}
          />

          

        </div>
      </section>

    </div>
  );
}