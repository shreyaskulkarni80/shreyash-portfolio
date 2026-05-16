"use client";

import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Website",
    description:
      "Built a full-stack e-commerce platform with user authentication, product catalog, shopping cart and secure checkout. Designed RESTful APIs for order processing, inventory management and role-based access control. Optimised MongoDB queries, reducing average API response time by approximately 30%.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    featured: true,
  },
  {
    title: "Online Learning Platform",
    description:
      "Developed a scalable LMS supporting course creation, video modules, enrollment and user progress tracking. Implemented JWT token-based authentication with role-based authorisation across all API endpoints. Ensured fully responsive UI delivering a seamless experience across desktop and mobile devices.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    featured: true,
  },
  {
    title: "Online Food Ordering Website",
    description:
      "Created a food ordering system with real-time menu updates, cart management and live order tracking. Built backend APIs for order handling, user management and concurrent session support.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    featured: true,
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Designed and deployed a responsive portfolio featuring GitHub & LinkedIn integration on Firebase Hosting.",
    tech: ["React.js", "Firebase Hosting"],
    featured: false,
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-foreground mb-12">
          <span className="text-primary font-mono text-xl">02.</span>
          Projects
          <span className="h-px bg-border flex-1 max-w-xs" />
        </h2>

        <div className="space-y-24">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <div
                key={project.title}
                className={`relative grid md:grid-cols-12 gap-4 items-center ${
                  index % 2 === 1 ? "md:text-right" : ""
                }`}
              >
                <div
                  className={`md:col-span-7 ${
                    index % 2 === 1 ? "md:col-start-6" : ""
                  }`}
                >
                  <p className="text-primary font-mono text-sm mb-2">
                    Featured Project
                  </p>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {project.title}
                  </h3>
                  <div className="bg-card p-6 rounded-lg shadow-xl mb-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div
                    className={`flex flex-wrap gap-3 font-mono text-sm text-muted-foreground ${
                      index % 2 === 1 ? "md:justify-end" : ""
                    }`}
                  >
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>

        <h3 className="text-xl font-semibold text-foreground mt-20 mb-8">
          Other Noteworthy Projects
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <div
                key={project.title}
                className="bg-card p-6 rounded-lg hover:translate-y-[-4px] transition-transform"
              >
                <div className="flex justify-between items-start mb-4">
                  <Folder className="w-10 h-10 text-primary" />
                  <div className="flex gap-4">
                    <Github className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                    <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
