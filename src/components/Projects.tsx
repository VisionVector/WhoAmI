const projects = [
  {
    title: "AI-Powered Recommendation Engine",
    description: "Built a scalable recommendation system using collaborative filtering and deep learning, processing millions of user interactions in real-time.",
    tech: ["Python", "TensorFlow", "Redis", "Kubernetes", "AWS"],
    icon: "🤖",
    github: "https://github.com/VisionVector",
    demo: "https://github.com/VisionVector",
  },
  {
    title: "Distributed Task Queue System",
    description: "Designed and implemented a high-throughput distributed task processing system handling 10M+ jobs daily with fault tolerance and auto-scaling.",
    tech: ["Go", "RabbitMQ", "PostgreSQL", "Docker", "Prometheus"],
    icon: "⚡",
    github: "https://github.com/VisionVector",
    demo: "https://github.com/VisionVector",
  },
  {
    title: "Real-time Analytics Platform",
    description: "Created a real-time data analytics pipeline processing streaming data from IoT devices with sub-second latency using event sourcing.",
    tech: ["Kafka", "Apache Spark", "Elasticsearch", "Grafana", "Kubernetes"],
    icon: "📊",
    github: "https://github.com/VisionVector",
    demo: "https://github.com/VisionVector",
  },
  {
    title: "LLM-Based Code Assistant",
    description: "Developed an intelligent code review and generation tool using LangChain and GPT-4, integrated with GitHub for automated PR analysis.",
    tech: ["Python", "LangChain", "OpenAI", "FastAPI", "GitHub API"],
    icon: "💻",
    github: "https://github.com/VisionVector",
    demo: "https://github.com/VisionVector",
  },
  {
    title: "Microservices E-commerce Backend",
    description: "Architected a complete e-commerce platform with 15+ microservices, implementing CQRS, event sourcing, and saga patterns.",
    tech: ["Node.js", "gRPC", "MongoDB", "Redis", "Docker Swarm"],
    icon: "🛒",
    github: "https://github.com/VisionVector",
    demo: "https://github.com/VisionVector",
  },
  {
    title: "ML Model Serving Platform",
    description: "Built a production-grade ML model serving infrastructure supporting A/B testing, canary deployments, and model versioning.",
    tech: ["Python", "FastAPI", "Triton", "Kubernetes", "MLflow"],
    icon: "🚀",
    github: "https://github.com/VisionVector",
    demo: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="text-[#a1a1aa] mt-4 max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in backend systems and AI/ML
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl hover:border-blue-600/50 transition-all hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{project.icon}</div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-[#a1a1aa] text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-blue-600/10 border border-blue-600/30 rounded text-xs text-blue-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.github} className="text-[#a1a1aa] hover:text-white text-sm flex items-center gap-1 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                  Code
                </a>
                <a href={project.demo} className="text-[#a1a1aa] hover:text-white text-sm flex items-center gap-1 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

